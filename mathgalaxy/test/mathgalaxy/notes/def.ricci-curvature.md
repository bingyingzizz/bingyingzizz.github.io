# Ricci 曲率　`def.ricci-curvature`　·　说明
根 `../`

**缩并与符号**：按 $R_{ijkl}=\langle R(\partial_i,\partial_j)\partial_k,\partial_l\rangle$ 排列，缩并第一、四个位置给 $g^{k\ell}R_{kij\ell}=\operatorname{Ric}_{ij}$。只交换前两项便得到 $g^{k\ell}R_{ikj\ell}=-\operatorname{Ric}_{ij}$，而缩并前两个位置则由反对称性得到零。换对对称性与两对反对称性给出 $\operatorname{Ric}_{ij}=\operatorname{Ric}_{ji}$。

二维公式见 `prop.ricci-surface`。反转曲面单位法向会改变有符号平均曲率 $H$ 的符号，内蕴的 $K,S$ 不变。

**独立分量数**：在固定度量下，曲率张量、Ricci 张量及数量曲率的独立分量数在二维依次为 $1,1,1$，三维为 $6,6,1$，四维为 $20,10,1$。三维的 Ricci 张量决定全部曲率，四维还需 Weyl 张量。

**Einstein 张量**：由缩并的第二 Bianchi 恒等式（`thm.bianchi-identity`），$G_{ij}=\operatorname{Ric}_{ij}-\frac12 Sg_{ij}$ 满足 $\nabla^iG_{ij}=0$。
