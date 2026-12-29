# 适配标架的余标架展开　`lem.adapted-frame`
适配标架给出参数域的余标架，并展开法向联络形式
layer 30 · 引理 · 活动标架与结构方程 · 微分几何
[在星图里打开](../#n=lem.adapted-frame)　·　[节点索引](../index.md)

设 $(e_1,e_2,e_3)$ 是沿正则曲面片的适配标架，$e_3=n$ 为单位法向。则 $\omega^3=0$，且 $\omega^1,\omega^2$ 在每一点构成参数域余切空间的基，即 $(\omega^1,\omega^2)$ 是参数域的余标架。因此存在唯一系数 $c_{ij}$ 使
$$\omega^i_{\ 3}=\sum_{j=1}^2 c_{ij}\omega^j,\qquad i=1,2.$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./lem.adapted-frame.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./lem.adapted-frame.3.md)

refs: Tu, Differential Geometry: Connections, Curvature, and Characteristic Classes, §12

## 说明
形式 $\omega^3$ 描述位置微分的法向分量。在环境空间中，即使沿平面取标准标架，也有 $\omega^3=\mathrm dz$，它限制到平面上才为零。弯曲由法向的变化记录。

引用：`lem.adapted-frame`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
