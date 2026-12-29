# 切映射的链式法则　`prop.differential-chain-rule`　·　续页（第 2 页）
[在星图里打开](../#n=prop.differential-chain-rule)　·　第 1 页 [nodes/prop.differential-chain-rule.md](./prop.differential-chain-rule.md)

## 陈述（续）
设 $F:N\to M$ 与 $G:M\to P$ 光滑，$p\in N$。
取图卡 $(U,\varphi)$、$(V,\psi)$，使 $p\in U$ 且 $F(U)\subseteq V$。在相应坐标基下，$\mathrm{d}F_{p}$ 的矩阵就是 $F$ 的局部表示的 Jacobi 矩阵：

$$\Bigl[\mathrm{d}F_{p}\Bigr]_{\varphi,\psi} = \Bigl(\frac{\partial (\psi \circ F \circ \varphi^{-1})^{i}}{\partial x^{j}}(x)\Bigr)_{i,j},\qquad x = \varphi(p).$$

$\mathrm{d}F_{p}$ 良定义且线性，并满足**链式法则**

$$\mathrm{d}(G \circ F)_{p} = \mathrm{d}G_{F(p)} \circ \mathrm{d}F_{p},\qquad \mathrm{d}(\operatorname{id}_{N})_{p} = \operatorname{id}_{T_{p}N}.$$

> 续见 [nodes/prop.differential-chain-rule.3.md](./prop.differential-chain-rule.3.md)
