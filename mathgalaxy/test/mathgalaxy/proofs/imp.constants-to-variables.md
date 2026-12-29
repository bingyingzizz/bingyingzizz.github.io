# 先避开重名变元，再把整个推导中的常元换回
`imp.constants-to-variables` · 推出 · strong 边 · 根 `../`

`def.provability` 可证明性 + `def.substitution` 代入 → `lem.constants-to-variables` 新常元换为变元

取从 $\Gamma^c$ 到 $\varphi^c$ 的一个推导 $d$。核对各行时若用到约束变元改名后的公式，把这有限多个公式也列入 $d$ 一并处理。于是 $d$ 只含有限多个符号，并只引用有限多个前提 $\gamma_1^c,\ldots,\gamma_m^c$。令 $V_0\subseteq V$ 为满足以下条件之一的变元 $x$ 的有限集，即 $x$ 在某个 $\gamma_i$ 或 $\varphi$ 中自由出现，或者 $c_x$ 在 $d$ 中出现。

> 续见 proofs/imp.constants-to-variables.2.md
