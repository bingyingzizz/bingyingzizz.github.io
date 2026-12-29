# 二进方盒穷竭开球并缩放
`imp.ball-volume-scaling` · 推出 · strong 边 · 根 `../`

`prop.lebesgue-euclidean-boxes` Lebesgue 测度的方盒刻画与构造 + `prop.measure-basic` 测度的基本性质 → `prop.ball-volume-scaling` 欧氏球体积的缩放公式

由欧氏 Lebesgue 测度的方盒公式，每个有界半开方盒的测度就是边长之积。因此 $y\mapsto x+ry$ 把其测度乘以 $r^n$。单位球包含边长 $1/\sqrt n$ 的中心半开方盒，又包含在边长 $2$ 的半开方盒中，故体积正且有限。

在边长 $2^{-k}$ 的半开二进网格中，取完全包含于单位开球的方盒之并 $D_k$。每层只需有限个不交方盒，网格逐次加细，且直径 $\sqrt n\,2^{-k}$ 趋零，因此 $D_k\uparrow B(0,1)$。其像递增穷尽 $B(x,r)$，每层均有 $m(x+rD_k)=r^n m(D_k)$，两边用下连续性即得。
