# 整数 ℤ　`def.int`　·　续页（第 2 页）
[在星图里打开](../#n=def.int)　·　第 1 页 [nodes/def.int.md](./def.int.md)

## 陈述（续）
在 $\mathbb{N} \times \mathbb{N}$ 上定义

$$(a, b) \sim (c, d) :\iff a + d = b + c$$

直观上 $(a, b)$ 代表 $a - b$，两个有序对等价就是差相同。这是一个等价关系。令

$$\mathbb{Z} := (\mathbb{N} \times \mathbb{N}) / \sim$$

$(a,b)$ 的等价类记作 $[a, b]$。在 $\mathbb{Z}$ 上规定**运算与序**：

$$[a, b] + [c, d] := [a + c,\ b + d]$$
$$[a, b] \cdot [c, d] := [ac + bd,\ ad + bc]$$
$$[a, b] \le [c, d] :\iff a + d \le b + c$$

各式右边用的是 $\mathbb{N}$ 的加法、乘法与序。等价关系的传递性，以及这三条规定与代表元的选择无关，见 `thm.int-ring`。

> 续见 [nodes/def.int.3.md](./def.int.3.md)
