# 切映射　`def.differential-map`
切映射（微分）
layer 27 · 定义 · 向量场与 Lie 结构 · 微分几何
[在星图里打开](../#n=def.differential-map)　·　[节点索引](../index.md)

相关性质与结果 · [切映射的链式法则](./prop.differential-chain-rule.md)

设 $F : N \to M$ 光滑，$p \in N$。定义

$$\mathrm{d}F_{p} : T_{p}N \longrightarrow T_{F(p)}M,\qquad \mathrm{d}F_{p}([\gamma]) := [F \circ \gamma],$$

即「过 $p$ 的曲线 $\gamma$」所在的类送到「过 $F(p)$ 的曲线 $F \circ \gamma$」所在的类。$\mathrm{d}F_{p}$ 叫 $F$ 在 $p$ 的**切映射**（也叫**微分**、微分映射）。
让 $p$ 跑遍 $N$ 得到一个切丛之间的映射 $\mathrm{d}F : TN \to TM$，$v \mapsto \mathrm{d}F_{\pi(v)}(v)$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.differential-map.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.differential-map.3.md)

refs: L. W. Tu, An Introduction to Manifolds, 2nd ed. (Universitext), §§8.2–8.3, 8.7

> 说明见 `notes/def.differential-map.md`

引用：`def.differential-map`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
