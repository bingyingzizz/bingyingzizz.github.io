# 用其余因子消掉其他分量
`imp.primary-decomposition` · 推出 · strong 边 · 根 `../`

`prop.generalized-multiplicity` 广义特征子空间的维数与核的稳定 + `prop.char-poly-basic` 特征多项式的系数与根 → `thm.primary-decomposition` 根子空间分解

由特征多项式的根判据，每个 $\lambda_i$ 都是特征值。广义特征子空间的维数公式给出各项的维数与不变性。设 $\sum_i v_i=0$，其中 $v_i\in G_{\lambda_i}$。固定 $i$，施以
$$P_i=\prod_{j\ne i}(T-\lambda_jI)^{m_j}.$$
每个因子都是 $T$ 的多项式，彼此交换，故除第 $i$ 项外其余项都被消去，得到 $P_i v_i=0$。

> 续见 proofs/imp.primary-decomposition.2.md
