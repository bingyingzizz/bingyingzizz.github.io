# 用支集的示性序列生成理想，再逐坐标检验恒等映射
`imp.fg-ideal-test-not-injective` · 推出 · strong 边 · 根 `../`

`def.injective-module` 内射模 + `def.finitely-generated-ideal` 有限生成理想 + `def.field` 域 → `ex.fg-ideal-test-not-injective` 有限生成理想检验不足以判定内射

**有限生成理想由一个示性序列生成。** 设 $J=(a_1,\ldots,a_n)$，$T$ 是各 $a_i$ 的非零坐标位置之并。令 $e\in R$ 在 $T$ 上取一，在其余坐标取零。每个 $a_i=a_ie$，故 $J\subseteq(e)$。反过来，对 $m\in T$，取最小的 $i$ 使 $a_i(m)\ne0$，令 $c_i(m)=a_i(m)^{-1}$，其余的 $c_j(m)$ 取零。对 $m\notin T$，令所有 $c_j(m)=0$。这样得到序列 $c_1,\ldots,c_n\in R$，且 $\sum_i c_ia_i=e$。所以 $J=(e)$。零理想对应 $T=\emptyset$。

**通过检验。** 设 $f:J\to I$ 是 $R$-线性映射，取 $x=f(e)\in I$。对 $a\in J=(e)$ 有 $a=ae$，故 $f(a)=f(ae)=a f(e)=ax$。

> 续见 proofs/imp.fg-ideal-test-not-injective.2.md
