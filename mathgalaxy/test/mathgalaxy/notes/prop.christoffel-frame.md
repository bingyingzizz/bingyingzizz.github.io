# 标架下的联络系数　`prop.christoffel-frame`　·　说明
根 `../`

若 $\dot\gamma=\sum_j v^j e_j$，则协变加速度的第 $k$ 个分量为
$$\dot v^k+\sum_j v^j\omega^k_{\ j}(\dot\gamma)=\dot v^k+\sum_{i,j}\omega^k_{\ j}(e_i)v^iv^j.$$
联络形式对速度线性，再乘一个速度分量仍给出二次项。

这里使用内蕴联络形式；若曲面嵌入欧氏三维空间，则它们正是沿适配标架的环境联络矩阵的 $2\times2$ 切向块，见 `prop.surface-induced-connection`。
