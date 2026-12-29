# 非负可测函数类　`def.lplus`
$L^{+}$：非负可测函数全体
layer 20 · 定义 · 积分 · 实变函数+数学分析
[在星图里打开](../#n=def.lplus)　·　[节点索引](../index.md)

固定可测空间 $(X,\mathcal M)$。记 $L^+$ 为所有取值于 $[0,+\infty]$ 的可测函数的集合。

## 为什么成立（入边，证明在 proofs/）
- [`def.sigma-algebra`](../nodes/def.sigma-algebra.md) σ-代数：用到了定义 σ-代数　[proofs/dep.integral41-25.md](../proofs/dep.integral41-25.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.lplus.3.md)

refs: Rudi Weikard, Real Analysis, MA 645/646 (2024), §1.1.7, p. 2；Folland, Real Analysis, §2.2

- …另有入边，续页见 [第 2 页](./def.lplus.2.md)

## 说明
⚠ 取值允许是 $\infty$，这是刻意的：先把积分对 $[0, +\infty ]$ 值的函数定义好，这样 $L^{+}$ 中递增序列的逐点极限仍在该类中，不必反复讨论「积分是不是有限」。

积分有限这一附加条件见 `def.integrable`。

引用：`def.lplus`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
