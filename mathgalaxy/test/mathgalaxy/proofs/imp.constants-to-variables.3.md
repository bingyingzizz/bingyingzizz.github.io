# 先避开重名变元，再把整个推导中的常元换回
`imp.constants-to-variables` · 推出 · strong 边 · 根 `../`

`def.provability` 可证明性 + `def.substitution` 代入 → `lem.constants-to-variables` 新常元换为变元

**换回常元。** 现在 $V_0$ 中的变元完全不出现在 $d'$ 中。对 $x\in V_0$，把 $d'$ 中的 $c_x$ 换成 $x$。对 $d'$ 中其余属于 $C$ 的常元，各换成一个从未使用的新变元。以 $\psi^*$ 和 $t^*$ 记替换的结果。换入的变元都不在 $d'$ 中出现，所以不受其中任何量词约束，没有变元捕获，也与 $d'$ 中的变元 $y$ 不同。因此替换保持联结词和量词。当 $t$ 在 $\psi$ 中对 $y$ 可自由代入时，$t^*$ 在 $\psi^*$ 中对 $y$ 也可自由代入，且
$$(\psi[t/y])^*=\psi^*[t^*/y].$$

> 续见 proofs/imp.constants-to-variables.4.md
