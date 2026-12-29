# Baer 判据只需检验主理想
`imp.pid-injective-divisible` · 推出 · strong 边 · 根 `../`

`thm.baer-criterion` 内射的理想判据 + `prop.injective-divisible` 内射模可除 + `def.divisible-module` 可除模 + `def.pid` 主理想整环 + `prop.zmod-is-ab` Z-模就是阿贝尔群 → `thm.pid-injective-divisible` 内射等价于可除

**（可除 $\implies$ 内射）** 用 `thm.baer-criterion`。设 $J \subseteq R$ 是理想，$f : J \to M$ 是 $R$-线性映射。主理想整环里 $J = (a)$。
- $a = 0$：$J = 0$，取 $x = 0$ 即可；
- $a \ne 0$：记 $y := f(a)$，由可除性取 $x \in M$ 使 $a x = y$。于是对 $r a \in J$：$f(r a) = r f(a) = r a x = (r a) x$ ✓，即 $f$ 就是「乘 $x$」。
故延拓总存在，$M$ 内射 ✓。

**（内射 $\implies$ 可除）** 由 `prop.injective-divisible`，内射模 $M$ 是可除模。整环中的非零元都是非零因子，故对每个 $a \ne 0$ 与 $y \in M$，有 $x \in M$ 使 $a x = y$ ✓。

> 续见 proofs/imp.pid-injective-divisible.2.md
