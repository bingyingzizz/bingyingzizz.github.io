# 导数级数在端点收敛时的单侧导数　`prop.power-series-endpoint-derivative`
导数级数在端点收敛时的单侧导数
layer 32 · 命题 · 函数列、幂级数与初等函数 · 数学分析
[在星图里打开](../#n=prop.power-series-endpoint-derivative)　·　[节点索引](../index.md)

所属主题 · [幂级数](./def.power-series.md)

设 $x_0,b$ 为不同的实数，$a_n$ 为实数或复数。记
$$S(x)=\sum_{n\ge0}a_n(x-x_0)^n,\qquad T(x)=\sum_{n\ge1}n a_n(x-x_0)^{n-1}.$$
若导数级数在 $b$ 收敛，则原级数在 $x_0$ 与 $b$ 之间的闭区间上一致收敛。若 $b>x_0$，则左导数 $S'_-(b)=T(b)$；若 $b<x_0$，则右导数 $S'_+(b)=T(b)$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.power-series-endpoint-derivative.2.md)

refs: K. Conrad, Boundary Behavior of Power Series: Abel’s Theorem, Theorem 3 and Corollary 5；W. Rudin, Principles of Mathematical Analysis, 3rd ed., Theorem 7.17 (uniform convergence of derivatives)

引用：`prop.power-series-endpoint-derivative`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
