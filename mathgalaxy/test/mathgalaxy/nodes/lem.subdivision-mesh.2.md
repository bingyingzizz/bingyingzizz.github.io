# 重分网径估计　`lem.subdivision-mesh`　·　续页（第 2 页）
[在星图里打开](../#n=lem.subdivision-mesh)　·　第 1 页 [nodes/lem.subdivision-mesh.md](./lem.subdivision-mesh.md)

## 陈述（续）
设 $K$ 为有限非空的 $d$ 维单纯复形。仅为估计网径，给每个顶点 $v$ 指定欧氏空间 $\mathbb R^N$ 中一点 $p_v$，不要求这些赋值构成嵌入。单形 $\sigma$ 对应凸包 $|\sigma|=\operatorname{conv}\{p_v:v\in\sigma\}$；单纯复形定义中的标准实现取 $p_v=e_v$。网径 $\operatorname{mesh}(K)$ 是各 $|\sigma|$ 直径的最大值。把重分 $K^{(1)}$ 的顶点 $\hat\sigma$ 放在重心 $\frac{1}{\#\sigma}\sum_{v\in\sigma}p_v$，按同一方式得到其各单形的凸包，则
$$\operatorname{mesh}(K^{(1)})\le\frac{d}{d+1}\operatorname{mesh}(K).$$
$K^{(1)}$ 仍为 $d$ 维，反复使用得 $\operatorname{mesh}(K^{(m)})\le\bigl(\frac{d}{d+1}\bigr)^m\operatorname{mesh}(K)$。

> 续见 [nodes/lem.subdivision-mesh.3.md](./lem.subdivision-mesh.3.md)
