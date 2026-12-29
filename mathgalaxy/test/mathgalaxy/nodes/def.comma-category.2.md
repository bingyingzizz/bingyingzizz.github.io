# 逗号范畴　`def.comma-category`　·　续页（第 2 页）
[在星图里打开](../#n=def.comma-category)　·　第 1 页 [nodes/def.comma-category.md](./def.comma-category.md)

## 陈述（续）
设 $F : \mathcal{A} \to \mathcal{C}$、$G : \mathcal{B} \to \mathcal{C}$ 是两个**靶相同**的函子。**逗号范畴** $F \downarrow G$ 以

$$\bigl\{(A, B, f) : A \in \mathcal{A},\ B \in \mathcal{B},\ f : F(A) \to G(B)\bigr\}$$

为对象，从 $(A, B, f)$ 到 $(A', B', f')$ 的态射是一对 $(a : A \to A',\ b : B \to B')$，使方块交换：

$$\begin{array}{ccc} F(A) & \xrightarrow{\;f\;} & G(B) \\[2pt] {\scriptstyle F(a)}\big\downarrow & & \big\downarrow{\scriptstyle G(b)} \\[2pt] F(A') & \xrightarrow[\;f'\;]{} & G(B') \end{array}$$

**两个特例**：取 $\mathcal{A} = \mathbf{1}$（只有恒等态射的单对象终范畴）时 $F$ 就是「选出 $\mathcal{C}$ 的一个对象 $X$」，此时 $F \downarrow G$ 记作 $X \downarrow G$；
取 $\mathcal{B} = \mathbf{1}$ 得 $F \downarrow Y$。

> 续见 [nodes/def.comma-category.3.md](./def.comma-category.3.md)
