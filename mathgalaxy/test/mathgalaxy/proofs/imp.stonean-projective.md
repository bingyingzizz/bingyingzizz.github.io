# 由 Yoneda 引理识别截面函子
`imp.stonean-projective` · 推出 · strong 边 · 根 `../`

`prop.free-abelian-sheaf-adjunction` 自由阿贝尔层的构造与投射性 + `lem.yoneda` 米田引理 + `prop.condab-section` 截面函子保极限余极限 + `def.finitely-presented-abelian` 阿贝尔范畴中的有限可表示对象 → `lem.stonean-projective` Stonean 给出有限表现投射对象

由自由凝聚态阿贝尔群的泛性质及 Yoneda 引理，$\operatorname{Hom}_{\mathrm{CondAb}}(\mathbb Z[F],M)\cong M(F)$。按 `prop.condab-section` ，界内自由紧 Hausdorff 空间上的评价逐点计算，界内 Stonean 空间则通过收缩得到同样的保极限和余极限性质。因此评价保余核，因而保满态射；也保滤过余极限。前者正是投射对象的 Hom 判据，后者正是有限表现对象的 Hom 判据。
