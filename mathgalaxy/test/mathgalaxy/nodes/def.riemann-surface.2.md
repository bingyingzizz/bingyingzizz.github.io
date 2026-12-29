# Riemann 曲面　`def.riemann-surface`　·　续页（第 2 页）
[在星图里打开](../#n=def.riemann-surface)　·　第 1 页 [nodes/def.riemann-surface.md](./def.riemann-surface.md)

## 陈述（续）
构造 Riemann 曲面的一种方式是把多值全纯函数的各支「叠」在一起得到的一层一层的曲面 —— 在它上面，原本多值的函数变成单值全纯函数；平面上看起来的「绕一圈换一支」，在曲面上就是「走到另一层」。

**定义（一维复流形）**：设 $S$ 是连通、Hausdorff、第二可数的拓扑空间，带开覆盖 $\{U_{\alpha}\}$ 及到复平面开集的同胚

$$\varphi_{\alpha}: U_{\alpha} \to \varphi_{\alpha}(U_{\alpha}) \subset \mathbb{C},$$

使得对任意 $\alpha, \beta$，转移映射 $\varphi_{\beta} \circ \varphi_{\alpha}^{-1}$ 在其定义域上**全纯**。这样的一张 $(S, \{\varphi_{\alpha}\})$ 称为 **Riemann 曲面**。
函数 $f:S\to\mathbb C$ 称为全纯，若每个局部表示 $f\circ\varphi_\alpha^{-1}$ 都全纯。两张坐标图的转移映射双向全纯，故可任选覆盖该点的一张图检验。

> 续见 [nodes/def.riemann-surface.3.md](./def.riemann-surface.3.md)
