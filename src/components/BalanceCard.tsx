import { useAppSelector } from "../app/hooks";
import { calculateBalances } from "../utils/balance";
import { formatMoney } from "../utils/money";

function BalanceCard() {
  const members = useAppSelector(
    (state) => state.expenses.members
  );

  const expenses = useAppSelector(
    (state) => state.expenses.expenses
  );

  const balances = calculateBalances(members, expenses);

  return (
    <section>
      <h2>Member Balances</h2>

      <div className="balance-list">
        {members.map((member) => {
          const balance = balances[member.id] ?? 0;

          return (
            <div key={member.id}>
              <h3>{member.name}</h3>

              {balance > 0 ? (
                <p>Gets back {formatMoney(balance)}</p>
              ) : balance < 0 ? (
                <p>Owes {formatMoney(Math.abs(balance))}</p>
              ) : (
                <p>Settled up</p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default BalanceCard;