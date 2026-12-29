# 小测地圆周长与曲率　`prop.geodesic-circle-length`
Bertrand–Puiseux 公式：由小测地圆的周长恢复曲率
layer 37 · 命题 · 内蕴几何 · 微分几何
[在星图里打开](../#n=prop.geodesic-circle-length)　·　[节点索引](../index.md)

在欧氏三维空间中的光滑曲面上固定一点 $p$，取切平面的一组标准正交基 $e_1,e_2$。令 $u(\theta)=e_1\cos\theta+e_2\sin\theta$。对充分小的 $\rho>0$，记测地圆 $\theta\mapsto\exp_p(\rho u(\theta))$ 在 $0\le\theta\le2\pi$ 上的弧长为 $L(\rho)$。则
$$L(\rho)=2\pi\rho-\frac{\pi}{3}K(p)\rho^3+O(\rho^4),\qquad
K(p)=\frac3\pi\lim_{\rho\downarrow0}\frac{2\pi\rho-L(\rho)}{\rho^3}.$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.geodesic-circle-length.2.md)

refs: Mitschriebwiki, Riemann’sche Geometrie (7 August 2018), §6, Länge von geodätischen Kreisen, p. 58 (limit formula, with the stronger smooth remainder derived here)

## 说明
正曲率点附近的小测地圆比同半径平面圆短，负曲率点附近则更长。曲率为零时，三次项消失，单凭此式不能断定两条曲线等长。

引用：`prop.geodesic-circle-length`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
