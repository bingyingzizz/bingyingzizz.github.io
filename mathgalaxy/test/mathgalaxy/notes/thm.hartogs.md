# Hartogs 定理　`thm.hartogs`　·　说明
根 `../`

例如 $\aleph(\mathbb N)$ 是最小的不可数序数，也记作 $\omega_1$。

Hartogs 数在 ZF 中就能构造，不需要选择公理。定理只说 $\aleph(X)$ 不能单射进 $X$，没有说 $X$ 能单射进 $\aleph(X)$。对每个 $X$ 都有后一种单射，等价于选择公理，见 `thm.cardinal-comparable`。

若沿序数递归且每步都须选取 $X$ 的一个新元素，递归不可能持续到选出 $\aleph(X)$ 个不同元素。这解释了 Hartogs 数在良序定理和 Zorn 引理证明中的作用。

这里 $X$ 必须是集合，不能代入所有序数组成的真类。真类的情形见 `thm.burali-forti`。
