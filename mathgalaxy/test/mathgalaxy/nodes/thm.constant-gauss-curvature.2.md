# 常 Gauss 曲率曲面　`thm.constant-gauss-curvature`　·　续页（第 2 页）
[在星图里打开](../#n=thm.constant-gauss-curvature)　·　第 1 页 [nodes/thm.constant-gauss-curvature.md](./thm.constant-gauss-curvature.md)

## 陈述（续）
设 $S$ 是欧氏三维空间中的光滑正则曲面，`def.gauss-curvature` $K$ 为常数。则每一点都有与下列模型的开集等距的邻域。

- $K=0$ 时为欧氏平面。
- $K>0$ 时为半径 $1/\sqrt K$ 的圆球面。
- $K<0$ 时为双曲圆盘 $|z|<1$，度量为 $4|\mathrm dz|^2/[(-K)(1-|z|^2)^2]$。

具体地，在任一点附近去掉中心并局部选取角度后，测地极坐标下的第一基本形式为
$$I=\mathrm d\rho^2+S_K(\rho)^2\,\mathrm d\theta^2,\qquad
S_K(\rho)=\begin{cases}
\rho & K=0,\\
\sin(\sqrt K\,\rho)/\sqrt K & K>0,\\
\sinh(\sqrt{-K}\,\rho)/\sqrt{-K} & K<0.
\end{cases}$$

> 续见 [nodes/thm.constant-gauss-curvature.3.md](./thm.constant-gauss-curvature.3.md)
