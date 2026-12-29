# 依测度 Cauchy ⟹ 收敛　`thm.cauchy-in-measure`
依测度 Cauchy 列必有依测度极限，且有一子列 a.e. 收敛
layer 29 · 定理 · 可测函数与收敛 · 实变函数+数学分析
[在星图里打开](../#n=thm.cauchy-in-measure)　·　[节点索引](../index.md)

所属主题 · [依测度 Cauchy](./def.cauchy-in-measure.md)

若实值或复值可测函数列 $\{f_n\}$ 依测度 Cauchy，则存在可测函数 $f$ 使

$$f_n \xrightarrow{\ \mu\ } f$$

并且存在**子列** $\{f_{n_j}\}$ 使

$$f_{n_j} \to f\quad  \text{a.e.}$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.cauchy-in-measure.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 5 页](./thm.cauchy-in-measure.5.md)

refs: Folland, Real Analysis, Theorem 2.30

## 说明
仅有一个几乎处处收敛的子列不能推出全列依测度收敛。例如在单点概率空间上，交替取零和一的常函数列有两个收敛子列，却不依测度 Cauchy。

引用：`thm.cauchy-in-measure`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
