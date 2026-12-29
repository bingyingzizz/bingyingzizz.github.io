# 给代表元的数对编号，取最小编号
`imp.integer-rational-countable` · 推出 · strong 边 · 根 `../`

`prop.at-most-countable-criteria` 至多可数集的判据 + `prop.finite-set-laws` 有限集的基本性质 + `def.int` 整数 ℤ + `def.rat` 有理数 ℚ → `cor.integer-rational-countable` ℤ 与 ℚ 可数

取 `prop.at-most-countable-criteria` 中的双射 $c:\mathbb N\times\mathbb N\to\mathbb N$。

**整数。** 按 `def.int` 的构造，每个整数都能写成 $a-b$，其中 $a,b\in\mathbb N$。把 $z\in\mathbb Z$ 送到满足 $z=a-b$ 的各对 $(a,b)$ 的编号 $c(a,b)$ 中最小的一个。编号确定数对，数对确定 $z$，故得单射 $u:\mathbb Z\to\mathbb N$。

**有理数。** 按 `def.rat` 的构造，每个有理数都能写成 $a/b$，其中 $a,b\in\mathbb Z$ 且 $b\ne0$。把 $q\in\mathbb Q$ 送到满足 $q=a/b$ 的各对 $(a,b)$ 所给出的 $c(u(a),u(b))$ 中最小的一个。由 $c$ 和 $u$ 的单射性，这个值确定 $(a,b)$，从而确定 $q$，故得单射 $\mathbb Q\to\mathbb N$。

> 续见 proofs/imp.integer-rational-countable.2.md
