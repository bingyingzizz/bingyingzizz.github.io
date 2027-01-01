# Ricci 曲率　`def.ricci-curvature`　·　说明
根 `../`

**独立分量数**：在一点处固定度量，满足黎曼曲率代数对称性（`prop.curvature-tensor-symmetries`）的代数曲率张量所成空间的维数，以及由它们缩并得到的 Ricci 张量与数量曲率所成空间的维数，在二维依次为 $1,1,1$，三维为 $6,6,1$，四维为 $20,10,1$（二维的 $\operatorname{Ric}=Kg$ 见 `prop.ricci-surface`）。三维的 Ricci 张量决定全部曲率，四维还需 Weyl 张量。

**Einstein 张量**：由缩并的第二 Bianchi 恒等式（`thm.bianchi-identity`），$G_{ij}=\operatorname{Ric}_{ij}-\frac12 Sg_{ij}$ 满足 $\nabla^iG_{ij}=0$。
