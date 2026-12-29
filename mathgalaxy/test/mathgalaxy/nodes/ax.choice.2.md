# 选择公理　`ax.choice`　·　续页（第 2 页）
[在星图里打开](../#n=ax.choice)　·　第 1 页 [nodes/ax.choice.md](./ax.choice.md)

## 陈述（续）
任意一族非空集合都可以「同时」各挑出一个元素。写成选择函数的形式：

$\operatorname{dom}$ 表示关系的定义域。这里还须明确要求 $f$ 是函数，记作 $\operatorname{Fun}(f)$。断言是「存在函数 $f$，$\operatorname{dom} f = F$，且每个 $X \in F$ 都有 $f(X) \in X$」：

$\forall F [ ( \forall X \in F, X \ne \emptyset ) \to \exists f ( \operatorname{Fun}(f) \wedge \operatorname{dom} f = F \wedge  \forall X \in F, f(X) \in X ) ]$

带指标族、笛卡尔积和两两不交族的等价表述见 `prop.choice-forms`。

空族的选择函数是空函数。

> 续见 [nodes/ax.choice.3.md](./ax.choice.3.md)
