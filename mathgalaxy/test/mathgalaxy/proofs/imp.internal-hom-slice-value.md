# 以自由阿贝尔群对象测试内 Hom
`imp.internal-hom-slice-value` · 推出 · strong 边 · 根 `../`

`prop.abelian-sheaf-tensor-construction` 阿贝尔层张量积的构造 + `prop.slice-shriek-projection` 切片的投影公式 + `prop.abelian-slice-adjunction` 切片上的正合左伴随 + `prop.free-abelian-sheaf-adjunction` 自由阿贝尔层的构造与投射性 + `prop.topos-morphism-abelian-adjunction` 拓扑斯态射在阿贝尔群上给出伴随 → `prop.internal-hom-slice-value` 内 Hom 的取值

设 $H=\underline{\mathrm{Hom}}_{\mathbb Z}(M,N)$。由 `prop.free-abelian-sheaf-adjunction`，$H(X)=\mathrm{Hom}(\mathbb Z[X],H)$，由张量与内 Hom 的伴随并交换张量因子，将它识别为 $\mathrm{Hom}(M\otimes\mathbb Z[X],N)$。由 `prop.slice-shriek-projection` 得到 $M\otimes\mathbb Z[X]\cong j_!j^{-1}M$。再用 `prop.abelian-slice-adjunction` 中的 $j_!\dashv j^{-1}$，最后用 `prop.topos-morphism-abelian-adjunction` 中的 $j^{-1}\dashv j_*$，依次得到切片中的态射群和最后一项。这些伴随给出的对应均自然且保持加法

> 续见 proofs/imp.internal-hom-slice-value.2.md
