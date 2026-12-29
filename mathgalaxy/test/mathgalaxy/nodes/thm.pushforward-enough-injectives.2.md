# 足够多内射层　`thm.pushforward-enough-injectives`　·　续页（第 2 页）
[在星图里打开](../#n=thm.pushforward-enough-injectives)　·　第 1 页 [nodes/thm.pushforward-enough-injectives.md](./thm.pushforward-enough-injectives.md)

## 陈述（续）
设 $X$ 是拓扑空间。则阿贝尔层范畴 $\mathbf{Ab}(X)$ **有足够多内射对象**：对每个 $\mathcal{F} \in \mathbf{Ab}(X)$，对每个 $x$ 选取到某个内射阿贝尔群的单射 $\mathcal{F}_{x} \rightarrowtail I_{x}$，这些选择诱导的映射

$$\mathcal{F} \longrightarrow \prod_{x \in X} i_{x,*}\, I_{x}$$

是**单射**，且目标是**内射层**。于是：
1. 每个层都有内射消解，且可取**下有界**的；
2. 截面函子 $\Gamma(X, -)$ 与任意连续映射 $f$ 的推前 $f_{*}$ 的右导出函子 $R^{q}\Gamma$、$R^{q}f_{*}$ 对下有界复形有定义，且与内射消解的选取无关；
3. $f_{*}$ 把内射层送到内射层。因此若 $I^\bullet$ 是下有界内射复形，则 $f_*I^\bullet$ 仍逐项内射，并且代表 $Rf_*I^\bullet$。

> 续见 [nodes/thm.pushforward-enough-injectives.3.md](./thm.pushforward-enough-injectives.3.md)
