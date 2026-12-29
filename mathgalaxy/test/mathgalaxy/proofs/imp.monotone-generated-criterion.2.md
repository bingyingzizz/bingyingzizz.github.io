# 分别固定并运算的两个变量，逐次推广封闭性
`imp.monotone-generated-criterion` · 推出 · strong 边 · 根 `../`

`thm.ring-monotone-sigma` 环 → σ-环 的判据 + `prop.set-class-properties` σ-代数的封闭性与判据 + `prop.generated-classes-minimal` 生成的集合族的最小性 + `def.monotone-class` 单调类 → `thm.monotone-class` 单调类定理

先看取补。令 $\mathcal D=\{A\in\mathfrak m:A^c\in\mathfrak m\}$。取补把递增列变为递减列，把并变为交，反之亦然，故 $\mathcal D$ 是单调类。由假设它含 $\mathcal E$，由最小性 $\mathcal D=\mathfrak m$。

再看二元并。对 $A\in\mathfrak m$ 令 $\mathcal K_A=\{B\in\mathfrak m:A\cup B\in\mathfrak m\}$。与固定集合取并保持两种单调极限，故 $\mathcal K_A$ 是单调类。若 $A\in\mathcal E$，由假设 $\mathcal E\subseteq\mathcal K_A$，从而 $\mathcal K_A=\mathfrak m$。于是对任意 $B\in\mathfrak m$ 和 $A\in\mathcal E$ 有 $A\cup B\in\mathfrak m$，即 $\mathcal E\subseteq\mathcal K_B$，同理 $\mathcal K_B=\mathfrak m$。

> 续见 proofs/imp.monotone-generated-criterion.3.md
