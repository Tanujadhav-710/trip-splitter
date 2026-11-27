
import { useEffect, useState } from "react";
import { useAppSelector } from "../app/hooks";
import BalanceCard from "../components/BalanceCard";
import ExpenseTable from "../components/ExpenseTable";

function Expenses() {
  const members = useAppSelector(
    (state) => state.expenses.members
  );

  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    const addedMessage = sessionStorage.getItem("expense-added");

    if (addedMessage === "true") {
      setShowSuccess(true);
      sessionStorage.removeItem("expense-added");
    }
  }, []);

  return (
    <main className="expenses-page">
      {showSuccess && (
        <p className="success-message" role="status">
          Expense added successfully!
        </p>
      )}

      <div className="page-heading">
        <div>
          <h1>Trip Expenses</h1>
          <p>Manage your trip spending and split expenses easily.</p>
        </div>
      </div>

      <section className="members-section">
        <h2>Trip Members</h2>

        <div className="member-grid">
          {members.map((member) => (
            <div className="member-card" key={member.id}>
              <div className="member-avatar">
                {member.name.charAt(0)}
              </div>
              <span>{member.name}</span>
            </div>
          ))}
        </div>
      </section>

      <BalanceCard />
      <ExpenseTable />
    </main>
  );
}

export default Expenses;
