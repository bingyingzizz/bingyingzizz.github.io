# 单射 / 满射 / 双射　`def.bijection`
单射 / 满射 / 双射
layer 4 · 定义 · 关系与函数 · 集合论
[在星图里打开](../#n=def.bijection)　·　[节点索引](../index.md)

相关性质与结果 · [双射与双侧逆](./prop.bijection-inverse.md)

设 $f:A\to B$。若 $f(a)=f(a')$ 总能推出 $a=a'$，称 $f$ 是**单射**。若对每个 $b\in B$ 都存在 $a\in A$ 使 $f(a)=b$，称它是**满射**。同时满足两条称为**双射**。

若 $g:B\to A$ 满足 $g\circ f=\operatorname{id}_A$ 和 $f\circ g=\operatorname{id}_B$，称 $g$ 是 $f$ 的**双侧逆**。

## 为什么成立（入边，证明在 proofs/）
- [`def.function`](../nodes/def.function.md) 映射：用到了定义 映射　[proofs/dep.function-bijection.md](../proofs/dep.function-bijection.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 2 页](./def.bijection.2.md)

refs: Math 521 (UW–Madison, Spring 2010), §6.2, p. 13; Definition 6.3, p. 14; Example 6.7, pp. 14–15

> 说明见 `notes/def.bijection.md`

引用：`def.bijection`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
