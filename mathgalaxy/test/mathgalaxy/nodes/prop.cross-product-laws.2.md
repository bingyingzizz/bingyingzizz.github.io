# 叉积的运算律　`prop.cross-product-laws`　·　续页（第 2 页）
[在星图里打开](../#n=prop.cross-product-laws)　·　第 1 页 [nodes/prop.cross-product-laws.md](./prop.cross-product-laws.md)

## 陈述（续）
设 $u,v,w\in\mathbb R^3$，用 $\det(u,v,w)$ 表示依次以三者为列的矩阵的行列式。

1. $\langle u\times v,w\rangle=\det(u,v,w)$。对固定的 $u,v$，使此式对一切 $w$ 成立的向量只有 $u\times v$。
2. 叉积对两个变元分别线性，$v\times u=-u\times v$，且 $u\times v$ 与 $u,v$ 都正交。
3. $\|u\times v\|^2=\|u\|^2\|v\|^2-\langle u,v\rangle^2$。特别地，$u\times v=0$ 当且仅当 $u,v$ 线性相关。
4. 若 $u,v$ 是正交的单位向量，则 $(u,v,u\times v)$ 是行列式为一的标准正交基。反过来，若标准正交基 $(u,v,w)$ 满足 $\det(u,v,w)=1$，则 $w=u\times v$。
5. 对三阶正交矩阵 $R$，有 $(Ru)\times(Rv)=(\det R)\,R(u\times v)$。

> 续见 [nodes/prop.cross-product-laws.3.md](./prop.cross-product-laws.3.md)
