# 向量空间范畴 Vect　`def.category-of-vector-spaces`　·　说明
根 `../`

把底环取为域，`prop.module-category-properties` 给出向量空间范畴的阿贝尔性。核是核子空间，余核是陪域对像的商空间。由 `thm.mod-enough-projectives`，这里有足够多投射对象。

遗忘函子 $\mathbf{Vect}_K\to\mathbf{Set}$ 忘掉加法与数乘。它忠实，因为线性映射由底层函数决定。它不满，例如常值函数 $K\to K$，$x\mapsto 1$ 不把零送到零。
