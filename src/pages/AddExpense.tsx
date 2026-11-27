
import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { addExpense } from "../features/expenses/expenseSlice";
import { rupeesToPaise } from "../utils/money";
import type { Category, Split } from "../types";

type SplitType = "equal" | "exact" | "percent";

function AddExpense() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const members = useAppSelector(
    (state) => state.expenses.members
  );

  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [paidBy, setPaidBy] = useState("");
  const [date, setDate] = useState(
    new Date().toLocaleDateString("en-CA")
  );
  const [category, setCategory] = useState<Category>("Food");

  const [splitType, setSplitType] = useState<SplitType>("equal");
  const [selectedMembers, setSelectedMembers] = useState<string[]>([]);
  const [exactShares, setExactShares] = useState<Record<string, string>>({});
  const [percentageShares, setPercentageShares] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});

  const categories: Category[] = [
    "Food",
    "Travel",
    "Stay",
    "Activities",
    "Other",
  ];

  function toggleMember(memberId: string) {
    setSelectedMembers((current) => {
      if (current.includes(memberId)) {
        return current.filter((id) => id !== memberId);
      }
      return [...current, memberId];
    });
  }

  function handleSplitTypeChange(value: SplitType) {
    setSplitType(value);
    setErrors({});
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const newErrors: Record<string, string> = {};

    const numericAmount = Number(amount);
    const amountInPaise = rupeesToPaise(numericAmount);

    // Description validation
    if (!description.trim()) {
      newErrors.description = "Description is required.";
    } else if (description.trim().length > 60) {
      newErrors.description =
        "Description cannot exceed 60 characters.";
    }

    // Amount validation
    if (!amount.trim() || !Number.isFinite(numericAmount)) {
      newErrors.amount =
        "Enter an amount between ₹0.01 and ₹10,00,000 with up to 2 decimal places.";
    } else if (numericAmount <= 0) {
      newErrors.amount = "Amount must be more than ₹0";
    } else if (
      numericAmount > 1000000 ||
      !/^\d+(\.\d{1,2})?$/.test(amount)
    ) {
      newErrors.amount =
        "Enter an amount between ₹0.01 and ₹10,00,000 with up to 2 decimal places.";
    }

    // Payer validation
    if (!members.some((member) => member.id === paidBy)) {
      newErrors.paidBy = "Please select who paid.";
    }

    // Date validation
    const today = new Date().toLocaleDateString("en-CA");

    if (!date) {
      newErrors.date = "Please select a date.";
    } else if (date > today) {
      newErrors.date = "Date cannot be in the future.";
    }

    // Member validation
    if (selectedMembers.length === 0) {
      newErrors.members =
        "Select at least one member for the split.";
    }

    // Exact split validation
    if (splitType === "exact" && selectedMembers.length > 0) {
      let exactTotal = 0;

      selectedMembers.forEach((memberId) => {
        const value = exactShares[memberId] ?? "";

        if (
          !/^\d+(\.\d{1,2})?$/.test(value) ||
          !Number.isFinite(Number(value))
        ) {
          newErrors[`share-${memberId}`] =
            "Enter a valid amount with up to 2 decimals.";
        } else {
          exactTotal += rupeesToPaise(Number(value));
        }
      });

      if (
        !newErrors.amount &&
        !Object.keys(newErrors).some((key) =>
          key.startsWith("share-")
        ) &&
        exactTotal !== amountInPaise
      ) {
        const difference = amountInPaise - exactTotal;

        newErrors.exactTotal =
          difference > 0
            ? `₹${(difference / 100).toFixed(2)} left to assign.`
            : `₹${(Math.abs(difference) / 100).toFixed(2)} over the expense amount.`;
      }
    }

    // Percentage split validation
    if (splitType === "percent" && selectedMembers.length > 0) {
      let percentageTotal = 0;

      selectedMembers.forEach((memberId) => {
        const value = percentageShares[memberId] ?? "";

        if (
          !/^\d+(\.\d{1,2})?$/.test(value) ||
          !Number.isFinite(Number(value)) ||
          Number(value) < 0 ||
          Number(value) > 100
        ) {
          newErrors[`share-${memberId}`] =
            "Enter a percentage between 0 and 100, with up to 2 decimals.";
        } else {
          percentageTotal += Number(value);
        }
      });

      if (
        !Object.keys(newErrors).some((key) =>
          key.startsWith("share-")
        ) &&
        Math.round(percentageTotal * 100) !== 10000
      ) {
        newErrors.percentageTotal =
          `Percentages must add up to 100%. Current total: ${percentageTotal.toFixed(2)}%.`;
      }
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    // Build the selected split type
    let split: Split;

    if (splitType === "equal") {
      split = {
        type: "equal",
        memberIds: selectedMembers,
      };
    } else if (splitType === "exact") {
      const shares: Record<string, number> = {};

      selectedMembers.forEach((memberId) => {
        shares[memberId] = rupeesToPaise(
          Number(exactShares[memberId])
        );
      });

      split = {
        type: "exact",
        shares,
      };
    } else {
      const shares: Record<string, number> = {};

      selectedMembers.forEach((memberId) => {
        shares[memberId] = Number(
          percentageShares[memberId]
        );
      });

      split = {
        type: "percent",
        shares,
      };
    }

    const newExpense = {
      id: crypto.randomUUID(),
      description: description.trim(),
      amount: amountInPaise,
      paidBy,
      date,
      category,
      split,
    };

    dispatch(addExpense(newExpense));

    sessionStorage.setItem("expense-added", "true");

    navigate("/");
  }

  return (
    <main className="add-expense-page">
      <h1>Add New Expense</h1>
      <p>Enter the details of your trip expense.</p>

      <form onSubmit={handleSubmit} noValidate>
        <div>
          <label htmlFor="description">Description</label>
          <input
            id="description"
            type="text"
            maxLength={60}
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="e.g. Dinner"
          />
          {errors.description && (
            <p role="alert">{errors.description}</p>
          )}
        </div>

        <div>
          <label htmlFor="amount">Amount (₹)</label>
          <input
            id="amount"
            type="text"
            inputMode="decimal"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            placeholder="Enter amount"
          />
          {errors.amount && (
            <p role="alert">{errors.amount}</p>
          )}
        </div>

        <div>
          <label htmlFor="paidBy">Paid By</label>
          <select
            id="paidBy"
            value={paidBy}
            onChange={(event) => setPaidBy(event.target.value)}
          >
            <option value="">Select payer</option>
            {members.map((member) => (
              <option key={member.id} value={member.id}>
                {member.name}
              </option>
            ))}
          </select>
          {errors.paidBy && (
            <p role="alert">{errors.paidBy}</p>
          )}
        </div>

        <div>
          <label htmlFor="date">Date</label>
          <input
            id="date"
            type="date"
            max={new Date().toLocaleDateString("en-CA")}
            value={date}
            onChange={(event) => setDate(event.target.value)}
          />
          {errors.date && (
            <p role="alert">{errors.date}</p>
          )}
        </div>

        <div>
          <label htmlFor="category">Category</label>
          <select
            id="category"
            value={category}
            onChange={(event) => {
              const selected = categories.find(
                (item) => item === event.target.value
              );
              if (selected) setCategory(selected);
            }}
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="splitType">Split Type</label>
          <select
            id="splitType"
            value={splitType}
            onChange={(event) => {
              const selected = ["equal", "exact", "percent"].find(
                (item) => item === event.target.value
              );

              if (
                selected === "equal" ||
                selected === "exact" ||
                selected === "percent"
              ) {
                handleSplitTypeChange(selected);
              }
            }}
          >
            <option value="equal">Split Equally</option>
            <option value="exact">Exact Amounts</option>
            <option value="percent">Percentages</option>
          </select>
        </div>

        <fieldset>
          <legend>
            {splitType === "equal"
              ? "Split equally among"
              : "Select members for the split"}
          </legend>

          {members.map((member) => (
            <label key={member.id}>
              <input
                type="checkbox"
                checked={selectedMembers.includes(member.id)}
                onChange={() => toggleMember(member.id)}
              />
              {member.name}
            </label>
          ))}

          {errors.members && (
            <p role="alert">{errors.members}</p>
          )}
        </fieldset>

        {splitType === "exact" && selectedMembers.length > 0 && (
          <fieldset>
            <legend>Enter each member's share (₹)</legend>

            {selectedMembers.map((memberId) => {
              const member = members.find(
                (item) => item.id === memberId
              );

              return (
                <div key={memberId}>
                  <label htmlFor={`exact-${memberId}`}>
                    {member?.name}
                  </label>
                  <input
                    id={`exact-${memberId}`}
                    type="text"
                    inputMode="decimal"
                    placeholder="Enter amount"
                    value={exactShares[memberId] ?? ""}
                    onChange={(event) =>
                      setExactShares((current) => ({
                        ...current,
                        [memberId]: event.target.value,
                      }))
                    }
                  />
                  {errors[`share-${memberId}`] && (
                    <p role="alert">
                      {errors[`share-${memberId}`]}
                    </p>
                  )}
                </div>
              );
            })}

            {errors.exactTotal && (
              <p role="alert">{errors.exactTotal}</p>
            )}
          </fieldset>
        )}

        {splitType === "percent" && selectedMembers.length > 0 && (
          <fieldset>
            <legend>Enter each member's percentage</legend>

            {selectedMembers.map((memberId) => {
              const member = members.find(
                (item) => item.id === memberId
              );

              return (
                <div key={memberId}>
                  <label htmlFor={`percent-${memberId}`}>
                    {member?.name} (%)
                  </label>
                  <input
                    id={`percent-${memberId}`}
                    type="text"
                    inputMode="decimal"
                    placeholder="e.g. 25"
                    value={percentageShares[memberId] ?? ""}
                    onChange={(event) =>
                      setPercentageShares((current) => ({
                        ...current,
                        [memberId]: event.target.value,
                      }))
                    }
                  />
                  {errors[`share-${memberId}`] && (
                    <p role="alert">
                      {errors[`share-${memberId}`]}
                    </p>
                  )}
                </div>
              );
            })}

            {errors.percentageTotal && (
              <p role="alert">{errors.percentageTotal}</p>
            )}
          </fieldset>
        )}

        <button type="submit">Save Expense</button>

        <button
          type="button"
          onClick={() => navigate("/")}
        >
          Cancel
        </button>
      </form>
    </main>
  );
}

export default AddExpense;
