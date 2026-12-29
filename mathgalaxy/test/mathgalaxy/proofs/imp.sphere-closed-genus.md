# 取二维球面的一阶整同调并计算自由秩
`imp.sphere-closed-genus` · 推出 · strong 边 · 根 `../`

`prop.sphere2-closed` 二维球面是闭曲面 + `prop.sphere2-orientable` 二维球面可定向 + `def.genus` 亏格 + `thm.sphere-homology` 球面的同调 → `prop.sphere2-genus` 二维球面的亏格

由 `prop.sphere2-closed` 与 `prop.sphere2-orientable`，该闭曲面可定向，可以使用亏格定义。在 `thm.sphere-homology` 中取 $n=2$、$p=1$，得 $H_1(S^2;\mathbb Z)=0$。零群的自由秩为零，按 `def.genus` 取其一半，故 $g(S^2)=0$。
