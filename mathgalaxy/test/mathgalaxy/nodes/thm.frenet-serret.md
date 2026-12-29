# Frenet–Serret 公式　`thm.frenet-serret`
Frenet–Serret 公式
layer 30 · 定理 · 活动标架与结构方程 · 微分几何
[在星图里打开](../#n=thm.frenet-serret)　·　[节点索引](../index.md)

设 $\gamma:I\to\mathbb R^3$ 是单位速 $C^2$ 曲线，曲率 $\kappa$ 处处为正，主法向 $N=T'/\kappa$ 属于 $C^1$。则其 Frenet 标架满足
$$T'=\kappa N,\qquad N'=-\kappa T+\tau B,\qquad B'=-\tau N.$$
把 $T,N,B$ 依次写成矩阵 $X$ 的三行，则
$$X'=AX,\qquad A=\begin{pmatrix}0&\kappa&0\\-\kappa&0&\tau\\0&-\tau&0\end{pmatrix}.$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.frenet-serret.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./thm.frenet-serret.3.md)

refs: L. W. Tu, Differential Geometry: Connections, Curvature, and Characteristic Classes (GTM 275), Problem 2.9；M. P. do Carmo, Differential Geometry of Curves and Surfaces (1976), §1-5, pp. 18–19（挠率符号相反）

> 说明见 `notes/thm.frenet-serret.md`

引用：`thm.frenet-serret`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
