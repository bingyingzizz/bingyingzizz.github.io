# imp.continuous-logarithms-differ · implication · draft translation

prop.exp-universal-cover + prop.connected-image-closure + def.connected ⇒ prop.continuous-logarithms-differ

A continuous difference lies in a discrete period lattice, so connectedness makes it constant

By the fiber formula in `prop.exp-universal-cover`, for each $x\in X$ we have $L_1(x)-L_2(x)\in2\pi i\mathbb Z$. This difference is continuous. By `prop.connected-image-closure`, its image is connected, whereas $2\pi i\mathbb Z$ is discrete and its nonempty connected subsets are singletons. Thus the difference is constantly $2\pi i k$ for an integer $k$, and since $X$ is nonempty, $k$ is unique.

Nonemptiness makes the integer unique; local path-connectedness and holomorphicity are not required.

[Chinese original](./imp.continuous-logarithms-differ.md)
