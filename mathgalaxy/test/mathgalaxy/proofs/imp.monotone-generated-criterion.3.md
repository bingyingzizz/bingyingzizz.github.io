# 分别固定并运算的两个变量，逐次推广封闭性
`imp.monotone-generated-criterion` · 推出 · strong 边 · 根 `../`

`thm.ring-monotone-sigma` 环 → σ-环 的判据 + `prop.set-class-properties` σ-代数的封闭性与判据 + `prop.generated-classes-minimal` 生成的集合族的最小性 + `def.monotone-class` 单调类 → `thm.monotone-class` 单调类定理

因此 $\mathfrak m$ 对取补与二元并封闭。它含非空的 $\mathcal E$，故非空。由 $A\cup A^c=X$ 和 $A\setminus B=(A^c\cup B)^c$ 知它是集合代数。由 `thm.ring-monotone-sigma`，它是含全集的 $\sigma$-环，再由 `prop.set-class-properties`，它是 $\sigma$-代数。由最小性 $\mathcal M(\mathcal E)\subseteq\mathfrak m$，两者相等。
