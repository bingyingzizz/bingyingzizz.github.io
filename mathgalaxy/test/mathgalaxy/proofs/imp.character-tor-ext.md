# 逐项配对张量与特征标
`imp.character-tor-ext` · 推出 · strong 边 · 根 `../`

`prop.qz-divisible-injective` 有理数模整数群可除且内射 + `thm.balanced-hom-tensor-adjunction` 双模的张量与 Hom 伴随 + `thm.mod-enough-projectives` 足够多投射对象 + `thm.ext-balanced` 扩展群的双边算法 + `def.tor` 挠积 → `prop.character-tor-ext` 挠积的特征对偶

由 `prop.qz-divisible-injective`，可除群 $D=\mathbb Q/\mathbb Z$ 是内射群，故 $(-)^+$ 正合。对任一链复形 $C_\bullet$，设 $Z_i=\ker d_i$、$B_i=\operatorname{im}d_{i+1}$。对偶闭元是消去 $B_i$ 的特征标，限制到 $Z_i$ 后给出 $Z_i/B_i$ 的特征标。反之，$Z_i/B_i$ 的特征标沿 $Z_i/B_i\hookrightarrow C_i/B_i$ 延拓，故限制映射满。若限制为零，则该特征标经 $C_i/Z_i\cong\operatorname{im}d_i$ 分解，再沿 $\operatorname{im}d_i\hookrightarrow C_{i-1}$ 延拓为 $h$，原特征标便是 $h d_i$。反之，所有 $h d_i$ 都在 $Z_i$ 上为零，故限制映射的核恰为对偶边界。故对偶将同调变为上同调。

> 续见 proofs/imp.character-tor-ext.2.md
