# Егоров 定理　`thm.egorov`
Егоров 定理：a.e. 收敛 $\implies$ 近一致
layer 24 · 定理 · 可测函数与收敛 · 实变函数+数学分析
[在星图里打开](../#n=thm.egorov)　·　[节点索引](../index.md)

设 $\mu(X) < \infty$，$f_n,f$ 为实值或复值可测函数，且 $f_n \to f$ a.e.。则 $f_n \to f$ **近一致**：

$$\forall\varepsilon > 0,\ \exists E \in \mathcal M :\ \mu(E) < \varepsilon$$
且 $f_n \rightrightarrows  f$ 在 $X \setminus E$ 上**一致收敛**。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.egorov.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./thm.egorov.4.md)

refs: Folland, Real Analysis, Theorem 2.33

## 说明
有限测度保证能对递减坏集使用上连续性。若去掉这一条件，结论可能失效。实轴上移动单位区间的示性函数处处收敛到零，却不近一致收敛，见 `prop.convergence-counterexamples` 第 (ii) 项。

引用：`thm.egorov`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
