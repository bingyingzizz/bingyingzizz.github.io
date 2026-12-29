# 度量完备化定理　`thm.metric-completion`
度量完备化的存在性与唯一性
layer 30 · 定理 · 度量空间 · 拓扑学
[在星图里打开](../#n=thm.metric-completion)　·　[节点索引](../index.md)

所属主题 · [度量完备化](./def.metric-completion.md)

每个度量空间 $(X,d)$ 都有度量完备化。可取 $X$ 中 Cauchy 列的等价类为点，两列等价当且仅当对应项之间的距离趋于零。距离和嵌入分别为
$$\widehat d([x_n],[y_n])=\lim_{n\to\infty}d(x_n,y_n),\qquad i(x)=[x,x,\ldots].$$
若度量空间 $(Y,\rho)$ 连同 $j:X\to Y$ 是另一个度量完备化，则存在唯一的满射等距映射 $T:\widehat X\to Y$ 满足 $T\circ i=j$，其中 $\widehat X$ 表示上述等价类组成的空间。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.metric-completion.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 5 页](./thm.metric-completion.5.md)

refs: J. K. Hunter and B. Nachtergaele, Applied Analysis (2000), Theorem 1.52, pp. 19–21

引用：`thm.metric-completion`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
