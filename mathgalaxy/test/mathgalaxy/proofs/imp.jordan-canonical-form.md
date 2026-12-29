# 根子空间分解 + 幂零块 $\implies$ Jordan 标准形
`imp.jordan-canonical-form` · 推出 · strong 边 · 根 `../`

`thm.primary-decomposition` 根子空间分解 + `thm.vsbasis` 基扩充定理 + `def.quotient-vs` 商空间 → `thm.jordan-canonical-form` Jordan 标准形

零空间取空基。其余情形由主分解定理 $V=\bigoplus_i V_i$，其中 $V_i=\ker(T-\lambda_iI)^{m_i}$ 对 $T$ 不变，且 $N_i=(T-\lambda_i I)|_{V_i}$ 幂零。

**逐层选链。** 固定 $W=V_i$、$N=N_i$。记 $K_j=\ker N^j$，取最小正整数 $s$ 使 $K_s=W$，$K_0=0$。对 $2\le j\le s$，$N$ 诱导单射

$$K_j/K_{j-1}\longrightarrow K_{j-1}/K_{j-2},\qquad [v]\longmapsto[Nv].$$

这是因为 $NK_{j-1}\subseteq K_{j-2}$，且 $Nv\in K_{j-2}$ 蕴含 $N^{j-1}v=0$。

> 续见 proofs/imp.jordan-canonical-form.2.md
