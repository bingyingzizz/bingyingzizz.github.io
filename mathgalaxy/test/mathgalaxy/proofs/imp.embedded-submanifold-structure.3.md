# 限制切片卡，并由浸入的局部标准形构造切片卡
`imp.embedded-submanifold-structure` · 推出 · strong 边 · 根 `../`

`def.embedded-submanifold` 嵌入子流形 + `prop.immersion-local-form` 浸入与淹没的局部标准形 → `prop.embedded-submanifold-structure` 嵌入子流形的光滑结构

**第 3 条。** 设 $\dim N=n$，$\dim M=m$，$p\in N$。由 `prop.immersion-local-form`，取 $p$ 附近的图卡 $(U,x)$ 与 $F(p)$ 附近的图卡 $(V,y)$，使 $F(U)\subseteq V$ 且 $F$ 的局部表示为 $x\mapsto(x,0)$。记 $O=x(U)\subseteq\mathbb R^n$，这是开集。$F$ 是到像的同胚，所以 $F(U)$ 在 $F(N)$ 中开，存在 $M$ 的开集 $W$ 使 $F(U)=F(N)\cap W$。令
$$V'=\{q\in V\cap W:(y^1(q),\ldots,y^n(q))\in O\}.$$
它是 $F(p)$ 的开邻域。下面验证 $F(N)\cap V'$ 恰由 $V'$ 中满足 $y^{n+1}=\cdots=y^m=0$ 的点组成。若 $q\in F(N)\cap V'$，则 $q\in F(N)\cap W=F(U)$，由局部表示知后 $m-n$ 个坐标为零。反过来，若 $q\in V'$ 的后 $m-n$ 个坐标为零，则它的前 $n$ 个坐标属于 $O$，所以 $q$ 是 $U$ 中

> 续见 proofs/imp.embedded-submanifold-structure.4.md
