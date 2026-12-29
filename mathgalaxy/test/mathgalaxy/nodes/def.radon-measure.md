# Radon 测度　`def.radon-measure`
Radon 测度：局部有限的 Borel 测度，外正则 + 开集内正则
layer 21 · 定义 · 测度的构造 · 实变函数+数学分析
[在星图里打开](../#n=def.radon-measure)　·　[节点索引](../index.md)

相关性质与结果 · [局部有限与紧集上有限](./prop.borel-local-finite.md)

设 $X$ 是局部紧 Hausdorff 空间。$X$ 上的 **Radon 测度** 是 Borel 测度 $\mu$，满足：

1. **局部有限**：每个 $x \in X$ 有开邻域 $U$ 使 $\mu(U) < \infty$。
2. **外正则**：对每个 Borel 集 $E$，$\mu(E)=\inf\{\mu(U):U\in\tau,\ E\subseteq U\}$，其中 $\tau$ 为 $X$ 的拓扑。
3. **开集上内正则**：对每个开集 $U$，$\mu(U)=\sup\{\mu(K):K\in\mathcal K,\ K\subseteq U\}$，其中 $\mathcal K$ 为 $X$ 的所有紧子集组成的族。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.radon-measure.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./def.radon-measure.4.md)

refs: Folland, Real Analysis, §7.1；Rudin, Real and Complex Analysis, Ch. 2

> 说明见 `notes/def.radon-measure.md`

引用：`def.radon-measure`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
