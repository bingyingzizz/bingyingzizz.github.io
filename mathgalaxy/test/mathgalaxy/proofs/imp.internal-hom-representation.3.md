# 把加法等式写成两箭头相等
`imp.internal-hom-representation` · 推出 · strong 边 · 根 `../`

`prop.topos-cartesian-closed` Grothendieck 拓扑斯是笛卡尔闭范畴 + `def.equalizer` 等化子 / 余等化子 + `def.internal-hom` 内 Hom + `prop.free-abelian-sheaf-adjunction` 自由阿贝尔层的构造与投射性 + `thm.giraud` Giraud 定理 + `lem.yoneda` 米田引理 → `prop.internal-hom-representation` 内 Hom 的等化子构造与自由源公式

由 Giraud 定理取小景表示，便可在此构造自由阿贝尔层。若 $M=\mathbb Z\cdot A$，则由自由阿贝尔层的伴随和指数伴随得
$$\operatorname{Hom}_{\mathbb Z}(M,N^X)\cong\operatorname{Hom}_{\mathcal T}(A,N^X)\cong\operatorname{Hom}_{\mathcal T}(X,N^A).$$
这些双射保持加法，故由 `lem.yoneda` 得阿贝尔群对象的同构。
