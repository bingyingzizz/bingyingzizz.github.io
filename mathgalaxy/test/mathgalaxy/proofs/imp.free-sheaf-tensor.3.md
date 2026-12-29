# 由 Yoneda 引理与张量–Hom 伴随
`imp.free-sheaf-tensor` · 推出 · strong 边 · 根 `../`

`prop.abelian-sheaf-tensor-construction` 阿贝尔层张量积的构造 + `prop.free-abelian-sheaf-adjunction` 自由阿贝尔层的构造与投射性 + `prop.internal-hom-representation` 内 Hom 的等化子构造与自由源公式 + `prop.topos-cartesian-closed` Grothendieck 拓扑斯是笛卡尔闭范畴 + `lem.yoneda` 米田引理 + `thm.giraud` Giraud 定理 → `prop.free-sheaf-tensor` 自由对象的张量积

式，第三步用 `prop.topos-cartesian-closed` 给出的指数伴随，最后一步再用自由对象的泛性质。所有对应对 $X,Y,N$ 自然，故由 `lem.yoneda`得到所求同构。
