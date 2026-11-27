## Out of scope: allowances and cover

Two questions that employees often expect Time Away to answer at validation time are deliberately left to other parts of the system.

The first is allowance. Whether an employee has enough annual leave left for a request depends on their contract, their start date, any days bought or sold, carry-over from the previous year, and bank holidays that fall on their working days. All of that lives in the balance service, which is owned by the payroll team and has its own rules for part-time staff and for employees who change contract during the year. `validateLeaveRequest` never looks at balances and never decides whether a request is affordable. A request that would take an employee into a negative balance is still valid here; the manager sees the projected balance on the approval screen and decides.

The second is cover. Whether a practice can spare the employee on those dates depends on the rota, on other approved absences and on the skills of the remaining staff. That is a judgement for the practice manager, supported by the rota planner's warnings. Validation never looks at other employees' requests and never rejects a request because colleagues are already off.

Keeping these questions out of validation has two benefits. It keeps the function pure, since both balances and rotas change constantly and would have to be fetched. And it keeps the error messages honest: a rejection from validation always means the request itself is malformed or against policy, never that it is merely inconvenient, so employees know they must change it rather than wait.

If a new rule is proposed, ask whether it depends only on the request and the policy. If it does, it may belong here. If it needs balances, rotas, other employees or the current time, it belongs in the approval stage instead.
