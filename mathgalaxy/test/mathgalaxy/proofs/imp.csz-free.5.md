# 按字典序挑单项式，对序数超限归纳
`imp.csz-free` · 推出 · strong 边 · 根 `../`

`def.profinite` 投射有限空间 + `thm.wellordering` 良序定理 + `def.wellorder` 良序集 + `thm.wellorder-ordinal` 良序集的序型 + `thm.ordinal-induction` 序数上的超限归纳 + `thm.stone-profinite` Stone ⟺ 投射有限 + `def.quotient-topology` 商拓扑 → `thm.csz-free` 整值连续函数群的自由性

现设 $\sum a_{m}\, e_{\mu} m + \sum b_{n}\, n = 0$ 是 $E(S)$ 中的关系。施 $\delta$ 得 $\sum a_{m}\, m|_{S'} = 0$，由对 $S'$ 的归纳假设 $a_{m} = 0$；再由对 $S_{\mu}$ 的归纳假设 $b_{n} = 0$。

所以 $E(S)$ 是 $C(S, \mathbb{Z})$ 的一组基。$\blacksquare$
