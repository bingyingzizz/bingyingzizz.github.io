# 幂的阶与循环群的生成元　`prop.order-of-power`
幂的阶与循环群的生成元
layer 20 · 命题 · 群作用与置换 · 抽象代数
[在星图里打开](../#n=prop.order-of-power)　·　[节点索引](../index.md)

所属主题 · [循环群](./def.cyclic-group.md)

若 $g$ 的阶为 $n<\infty$，则对每个整数 $k$，
$$\operatorname{ord}(g^k)=\frac n{\gcd(n,k)}.$$
所以 $g^k$ 生成 $\langle g\rangle$ 当且仅当 $\gcd(n,k)=1$。这样的生成元恰有 $\varphi(n)$ 个。

## 为什么成立（入边，证明在 proofs/）
- [`prop.cyclic-model`](../nodes/prop.cyclic-model.md) 循环子群与元素的阶 + [`thm.bezout`](../nodes/thm.bezout.md) Bézout 恒等式 + [`def.euler-phi`](../nodes/def.euler-phi.md) Euler 函数：约去指数与阶的最大公因数　[proofs/imp.order-of-power.md](../proofs/imp.order-of-power.md)

- …另有入边，续页见 [第 2 页](./prop.order-of-power.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./prop.order-of-power.3.md)

refs: Dummit and Foote, Abstract Algebra, 3rd ed., §2.3, Cyclic Groups and Cyclic Subgroups

引用：`prop.order-of-power`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
