# imp.path-components-vs-connected · implication · draft translation

First take a path component $P$. If $P$ is the union of two nonempty disjoint relatively open sets, assigning values $0,1$ on the two pieces gives a continuous real-valued function. By `prop.path-components`, there is a path in $P$ joining the two pieces. By `prop.continuous-composition`, its composition with the function is continuous on $[0,1]$, with endpoint values $0,1$ but not taking the value $1/2$, contrary to the intermediate value theorem. Therefore $P$ is connected. By `prop.connected-components`, it lies in a unique connected component $C$.

> continued in proofs/imp.path-components-vs-connected.en.3.md
