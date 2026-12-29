# 零点定理　`cor.zero-point`
零点定理（Bolzano 定理）
layer 25 · 推论 · 连续与紧性 · 数学分析
[在星图里打开](../#n=cor.zero-point)　·　[节点索引](../index.md)

一般结论 · [介值定理](./thm.ivt.md)

设 $f$ 在 $[a, b]$ 上连续，且 $f(a)$ 与 $f(b)$ **异号**（$f(a) f(b) < 0$）。则存在 $\xi \in (a, b)$ 使

$$f(\xi) = 0$$

## 为什么成立（入边，证明在 proofs/）
- [`thm.ivt`](../nodes/thm.ivt.md) 介值定理：介值定理 $\implies$ 零点定理　[proofs/imp.zero-point.md](../proofs/imp.zero-point.md)
- [`def.interval`](../nodes/def.interval.md) 区间：用到了定义 区间　[proofs/dep.interval-to-zero-point.md](../proofs/dep.interval-to-zero-point.md)

refs: J. Lebl, Basic Analysis I, v6.3, 3.3.7

- …另有入边，续页见 [第 2 页](./cor.zero-point.2.md)

## 说明
这是介值定理取 $c=0$ 的情形。端点函数值严格异号保证开区间内有零点。若只知 $f(a)=0$，则无法保证内部也有零点，例如 $f(x)=x-a$。

内部有零点也不要求端点异号，例如 $x^2$ 在 $[-1,1]$ 上的情形。

引用：`cor.zero-point`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
