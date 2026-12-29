# 用无重根性排除较低的阶
`imp.cyclotomic-reduction-roots` · 推出 · strong 边 · 根 `../`

`def.formal-derivative` 形式导数 + `lem.cyclotomic-factorization` 分圆分解与分圆多项式的整系数性 + `prop.zmodn-field` 剩余类环的域判据 + `thm.multiple-root-gcd` 重根的最大公因式判据 + `prop.cyclic-model` 循环子群与元素的阶 → `prop.cyclotomic-reduction-roots` 模素数约化后的分圆多项式与根的阶

将 `lem.cyclotomic-factorization` 的整系数恒等式约化，得 $X^n-1=\prod_{d\mid n}\overline{\Phi_d}$。因左边无重根，任意两个不同因子不能有公共根。若 $a$ 是 $\overline{\Phi_n}$ 的根，则 $a^n=1$，故 $a\ne0$ 且由 `prop.cyclic-model`，其阶 $d$ 整除 $n$。若 $d<n$，对 $X^d-1$ 用同一分解，知 $a$ 又是某个 $\overline{\Phi_e}$ 的根，其中 $e\mid d$，与无公共根矛盾。反之，阶为 $n$ 的 $a$ 是某个 $\overline{\Phi_d}$ 的根，其中 

> 续见 proofs/imp.cyclotomic-reduction-roots.3.md
