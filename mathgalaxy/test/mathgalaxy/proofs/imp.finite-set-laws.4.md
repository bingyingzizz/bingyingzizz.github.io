# 对自然数归纳，用对换固定末元素
`imp.finite-set-laws` · 推出 · strong 边 · 根 `../`

`def.finite-set` 有限集与无限集 + `thm.induction` 归纳原理与递推定义 + `thm.nat-arith-laws` 自然数的运算律 + `prop.nat-well-order` 自然数的良序性 → `prop.finite-set-laws` 有限集的基本性质

**并与积。** 上一段已说明，给有限集添入一个新元素仍得有限集。设 $X,Y$ 有限，则 $Y\setminus X$ 有限。对它的元素个数归纳，每次添入一个元素，便知 $X\cup Y=X\cup(Y\setminus X)$ 有限。再对 $Y$ 的元素个数归纳证明 $X\times Y$ 有限。$Y=\emptyset$ 时积是空集。若 $Y=Y'\cup\{y\}$，其中 $y\notin Y'$，则 $X\times Y=(X\times Y')\cup(X\times\{y\})$。前一项由归纳假设有限，后一项与 $X$ 等势，所以并有限。

> 续见 proofs/imp.finite-set-laws.5.md
