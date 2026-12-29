# 有理数 ℚ　`def.rat`　·　续页（第 2 页）
[在星图里打开](../#n=def.rat)　·　第 1 页 [nodes/def.rat.md](./def.rat.md)

## 陈述（续）
在 $\mathbb{Z} \times (\mathbb{Z} \setminus \{0\})$ 上定义

$$(a, b) \sim (c, d) :\iff ad = bc$$

直观上 $(a, b)$ 代表 $a/b$，两个有序对等价就是分数值相同。这是一个等价关系。令

$$\mathbb{Q} := (\mathbb{Z} \times (\mathbb{Z} \setminus \{0\})) / \sim$$

$(a,b)$ 的等价类记作 $a/b$。由 $a/b=(-a)/(-b)$，每个有理数都可以写成分母为正的分式。规定**运算与序**：

$$\frac{a}{b} + \frac{c}{d} := \frac{ad + bc}{bd}, \qquad \frac{a}{b} \cdot \frac{c}{d} := \frac{ac}{bd}, \qquad \frac{a}{b} \le \frac{c}{d} :\iff ad \le bc \quad (b, d > 0)$$

等价关系的传递性、分母之积非零，以及这些规定与代表元的选择无关，见 `thm.rat-ordered-field`。

> 续见 [nodes/def.rat.3.md](./def.rat.3.md)
