# 先数互异根，再数循环群的生成元
`imp.roots-of-unity-cyclic` · 推出 · strong 边 · 根 `../`

`def.formal-derivative` 形式导数 + `def.euler-phi` Euler 函数 + `thm.finite-multiplicative-subgroup-cyclic` 域的乘法群的有限子群是循环群 + `prop.root-bound` 根的个数不超过次数 + `thm.multiple-root-gcd` 重根的最大公因式判据 + `prop.order-of-power` 幂的阶与循环群的生成元 + `thm.fundamental-algebra` 代数基本定理 → `prop.roots-of-unity-cyclic` 单位根群的阶与本原根

设 $X^n-1$ 分裂且 $n\cdot1_F\ne0$。其形式导数为 $nX^{n-1}$。原多项式与导数互素，因为 $X$ 乘导数再除以 $n$，减去原多项式就得到 $1$。由重根判据，分裂所得的 $n$ 个根两两不同。取生成元 $\zeta$。由幂的阶公式，$\zeta^a$ 的阶为 $n/\gcd(a,n)$，故本原 $n$ 次单位根恰为满足 $1\le a\le n$ 且 $\gcd(a,n)=1$ 的 $\zeta^a$，按 Euler 

> 续见 proofs/imp.roots-of-unity-cyclic.3.md
