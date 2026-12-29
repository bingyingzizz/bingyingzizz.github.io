# 用插值多项式把向量分配到各个特征子空间
`imp.diagonalizable-minimal` · 推出 · strong 边 · 根 `../`

`prop.operator-minimal-polynomial` 算子极小多项式的存在唯一性与整除判据 + `prop.root-bound` 根的个数不超过次数 + `thm.vsbasis` 基扩充定理 → `prop.diagonalizable-minimal` 用极小多项式判定可对角化

反过来，设 $\mu_T=\prod_{i=1}^d(x-\lambda_i)$，各根在 $K$ 中且互异。非零空间上常数 $1$ 不能零化算子，故 $d\ge1$。令
$$L_i(x)=\prod_{j\ne i}\frac{x-\lambda_j}{\lambda_i-\lambda_j}.$$
在每个 $\lambda_j$ 处恰有一项取值一，其他项为零。由多项式根数上界，次数小于 $d$ 且在这 $d$ 点为零的 $\sum_iL_i-1$ 恒为零。于是 $v=\sum_i L_i(T)v$。因为 $(x-\lambda_i)L_i$ 是 $\mu_T$ 的常数倍，$(T-\lambda_i I)L_i(T)v=0$。故每个非零分量都是特征向量。让 $v$ 遍历全空间，所得非零分量张成全空间，由基扩充定理从这一生成集中选取一组基即可。
