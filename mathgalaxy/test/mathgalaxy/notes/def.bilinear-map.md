# 双线性映射　`def.bilinear-map`　·　说明
根 `../`

双线性与作为直积模上的模同态是不同条件。以实向量空间为例， $(x,y)\mapsto xy$ 双线性却不联合线性，$(x,y)\mapsto x+y$ 联合线性却不双线性。模上的张量积对双线性映射的泛性质见 `prop.module-tensor-universal`。当 $R=K$ 为域、$M=V,N=W,P=U$ 时，由张量积的万有性质得到 $\operatorname{Bil}(V,W;U)\cong\operatorname{Hom}(V\otimes W,U)$，参见 `thm.tensor-universal-property`。进一步取 $U=K$，得到 `def.bilinear-form`。
