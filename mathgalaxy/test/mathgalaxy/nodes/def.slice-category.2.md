# 切片范畴　`def.slice-category`　·　续页（第 2 页）
[在星图里打开](../#n=def.slice-category)　·　第 1 页 [nodes/def.slice-category.md](./def.slice-category.md)

## 陈述（续）
设 $\mathcal{C}$ 是范畴，$T$ 是 $\mathcal{C}$ 上的预层。**切片范畴** $\mathcal{C}/T$（也记 $\mathcal{C}_{T}$）定义如下：

1. 对象是「$\mathcal{C}$ 的对象 $X$ 加上一个截面 $s \in T(X)$」组成的对 $(X, s)$；
2. 从 $(X, s)$ 到 $(X', s')$ 的态射是使 $T(f)(s') = s$ 的 $f : X \to X'$。

遗忘函子 $j_T$ 把 $(X,s)$ 送到 $X$，把态射送到其底箭头。其与预层范畴中通常切片的关系见 `prop.slice-cartesian`。

按 `def.elements-category` 对协变函子的约定，这里 $\mathcal C/T=\operatorname{el}(T)^{\mathrm{op}}$，其中 $T$ 的定义域是 $\mathcal C^{\mathrm{op}}$。

> 续见 [nodes/def.slice-category.3.md](./def.slice-category.3.md)
