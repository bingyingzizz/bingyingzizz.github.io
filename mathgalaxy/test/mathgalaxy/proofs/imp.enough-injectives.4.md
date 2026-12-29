# 嵌入 $\mathbb{Q}/\mathbb{Z}$ 的积，再从 $\mathbb Z$ 余诱导到 $R$
`imp.enough-injectives` · 推出 · strong 边 · 根 `../`

`prop.character-cogenerator` 特征标分离点 + `def.coinduced-module` 余诱导模 + `prop.coinduction-adjunction` 标量限制与余诱导的伴随 → `thm.mod-enough-injectives` 足够多内射对象

**构造消解。** 于是每个模都能嵌入内射模。从 $M\hookrightarrow I^0$ 开始，对每个 $n\ge0$，将进入 $I^n$ 的箭头的余核嵌入内射模 $I^{n+1}$。以余核投影与该嵌入的复合作为微分。因后者单，复合的核就是余核投影的核，恰为进入 $I^n$ 的箭头的像。逐次构造便得到内射消解。∎

> $\mathbb{Q}/\mathbb{Z}$ 的内射性来自主理想整环上的可除性判据。这个构造利用了模的元素和底层加法群，一般 Grothendieck 范畴中的存在性要另行证明，见 `prop.grothendieck-enough-injectives`。
