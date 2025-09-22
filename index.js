// Filtros globales
Vue.filter('currency', function(value, symbol = '$') {
    if (!value) return ''
    return symbol + parseFloat(value).toFixed(2)
})

Vue.filter('uppercase', function(value) {
    if (!value) return ''
    return value.toString().toUpperCase()
})

Vue.filter('capitalize', function(value) {
    if (!value) return ''
    return value.toString().charAt(0).toUpperCase() + value.slice(1)
})

Vue.filter('reverse', function(value) {
    if (!value) return ''
    return value.toString().split('').reverse().join('')
})

Vue.filter('formatDate', function(value) {
    if (!value) return ''
    return new Date(value).toLocaleDateString('es-ES', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    })
})

Vue.filter('timeAgo', function(value) {
    if (!value) return ''
    const now = new Date()
    const diff = now - new Date(value)
    const minutes = Math.floor(diff / 60000)
    
    if (minutes < 1) return 'Ahora mismo'
    if (minutes < 60) return `Hace ${minutes} minutos`
    
    const hours = Math.floor(minutes / 60)
    if (hours < 24) return `Hace ${hours} horas`
    
    const days = Math.floor(hours / 24)
    return `Hace ${days} días`
})

// Directivas personalizadas
Vue.directive('focus', {
    inserted: function(el) {
        el.focus()
    }
})

Vue.directive('color', {
    bind: function(el, binding) {
        el.style.backgroundColor = binding.value || '#f0f0f0'
    },
    update: function(el, binding) {
        el.style.backgroundColor = binding.value || '#f0f0f0'
    }
})

Vue.directive('tooltip', {
    bind: function(el, binding) {
        el.setAttribute('title', binding.value)
        el.style.position = 'relative'
        el.style.cursor = 'help'
    },
    update: function(el, binding) {
        el.setAttribute('title', binding.value)
    }
})

// Componente de tarjeta de usuario
Vue.component('user-card', {
    props: {
        user: {
            type: Object,
            required: true
        }
    },
    template: `
        <div class="user-card">
            <div class="user-avatar">
                <i class="fas fa-user"></i>
            </div>
            <div class="user-info">
                <h4>{{ user.name }}</h4>
                <p>{{ user.email }}</p>
                <p>{{ user.role }}</p>
                <div class="user-actions">
                    <button @click="editUser" class="btn btn-small btn-primary">
                        <i class="fas fa-edit"></i> Editar
                    </button>
                    <button @click="deleteUser" class="btn btn-small btn-danger">
                        <i class="fas fa-trash"></i> Eliminar
                    </button>
                </div>
            </div>
        </div>
    `,
    methods: {
        editUser() {
            this.$emit('update-user', this.user)
        },
        deleteUser() {
            this.$emit('delete-user', this.user.id)
        }
    }
})

// Componente modal
Vue.component('modal-component', {
    props: {
        value: Boolean
    },
    template: `
        <transition name="modal">
            <div v-show="value" class="modal-overlay" @click="closeModal">
                <div class="modal-content" @click.stop>
                    <div class="modal-header">
                        <slot name="header"></slot>
                        <button @click="closeModal" class="modal-close">
                            <i class="fas fa-times"></i>
                        </button>
                    </div>
                    <div class="modal-body">
                        <slot name="body"></slot>
                    </div>
                    <div class="modal-footer">
                        <slot name="footer"></slot>
                    </div>
                </div>
            </div>
        </transition>
    `,
    methods: {
        closeModal() {
            this.$emit('input', false)
        }
    }
})

// Componente de comunicación padre-hijo
Vue.component('parent-child-demo', {
    data() {
        return {
            parentMessage: 'Mensaje desde el padre',
            childMessages: []
        }
    },
    template: `
        <div class="parent-child-demo">
            <div class="parent-section">
                <h4>Componente Padre</h4>
                <input v-model="parentMessage" class="input-field">
                <p><strong>Mensajes del hijo:</strong></p>
                <ul>
                    <li v-for="(msg, index) in childMessages" :key="index">{{ msg }}</li>
                </ul>
            </div>
            <child-component 
                :parent-message="parentMessage"
                @child-event="handleChildEvent"
            ></child-component>
        </div>
    `,
    methods: {
        handleChildEvent(message) {
            this.childMessages.push(message)
        }
    },
    components: {
        'child-component': {
            props: ['parentMessage'],
            data() {
                return {
                    childMessage: ''
                }
            },
            template: `
                <div class="child-section">
                    <h4>Componente Hijo</h4>
                    <p><strong>Mensaje del padre:</strong> {{ parentMessage }}</p>
                    <input v-model="childMessage" placeholder="Mensaje al padre" class="input-field">
                    <button @click="sendToParent" class="btn btn-primary">
                        Enviar al Padre
                    </button>
                </div>
            `,
            methods: {
                sendToParent() {
                    if (this.childMessage.trim()) {
                        this.$emit('child-event', this.childMessage)
                        this.childMessage = ''
                    }
                }
            }
        }
    }
})

// Componente del ciclo de vida
Vue.component('lifecycle-component', {
    props: ['counter'],
    data() {
        return {
            internalData: 'Datos internos del componente'
        }
    },
    template: `
        <div class="lifecycle-component">
            <h4>Componente de Prueba</h4>
            <p><strong>Counter:</strong> {{ counter }}</p>
            <p><strong>Datos internos:</strong> {{ internalData }}</p>
            <button @click="updateData" class="btn btn-info">
                Actualizar Datos Internos
            </button>
        </div>
    `,
    created() {
        console.log('Lifecycle Component: created')
    },
    mounted() {
        console.log('Lifecycle Component: mounted')
    },
    updated() {
        console.log('Lifecycle Component: updated')
    },
    destroyed() {
        console.log('Lifecycle Component: destroyed')
    },
    methods: {
        updateData() {
            this.internalData = 'Datos actualizados: ' + new Date().toLocaleTimeString()
        }
    }
})

// Instancia principal de Vue
new Vue({
    el: '#app',
    data: {
        // Navegación
        activeSection: 0,
        sections: [
            { title: 'Data Binding', icon: 'fas fa-exchange-alt' },
            { title: 'Directivas', icon: 'fas fa-code' },
            { title: 'Computed & Watch', icon: 'fas fa-calculator' },
            { title: 'Métodos & Eventos', icon: 'fas fa-mouse-pointer' },
            { title: 'Componentes', icon: 'fas fa-puzzle-piece' },
            { title: 'Transiciones', icon: 'fas fa-magic' },
            { title: 'Filtros & Directivas', icon: 'fas fa-filter' },
            { title: 'Lifecycle', icon: 'fas fa-sync-alt' }
        ],

        // Sección 1: Data Binding
        message: 'Vue.js es increíble!',
        htmlMessage: '<span style="color: red; font-weight: bold;">HTML</span>',
        placeholder: 'Escribe algo aquí...',
        isDisabled: false,
        isHighlighted: false,
        hasError: false,
        isSuccess: false,
        fontSize: 16,
        textColor: '#333',

        // Sección 2: Directivas
        conditionalType: 'info',
        showElement: true,
        tasks: [
            { id: 1, text: 'Aprender Vue.js', completed: false },
            { id: 2, text: 'Crear componentes', completed: true },
            { id: 3, text: 'Implementar directivas', completed: false }
        ],
        newTask: '',
        taskIdCounter: 4,
        formData: {
            text: 'Texto de ejemplo',
            number: 42,
            checked: false,
            radio: 'opcion1',
            selected: 'Vue.js'
        },

        // Sección 3: Computed y Watchers
        calc: {
            num1: 10,
            num2: 5
        },
        firstName: 'Juan',
        lastName: 'Pérez',
        searchQuery: '',
        searchResults: [],
        searchCount: 0,
        lastSearch: '',
        searchDatabase: [
            'JavaScript', 'Vue.js', 'React', 'Angular', 'Node.js',
            'HTML', 'CSS', 'TypeScript', 'Python', 'Java'
        ],

        // Sección 4: Métodos y Eventos
        eventLog: [],
        keyInput: '',
        comboInput: '',
        keyPressed: '',
        counter: 0,

        // Sección 5: Componentes
        users: [
            { id: 1, name: 'Ana García', email: 'ana@example.com', role: 'Desarrolladora' },
            { id: 2, name: 'Carlos López', email: 'carlos@example.com', role: 'Diseñador' },
            { id: 3, name: 'María Torres', email: 'maria@example.com', role: 'Product Manager' }
        ],
        showModal: false,

        // Sección 6: Transiciones
        showTransition: true,
        animatedItems: [
            { id: 1, text: 'Item 1', color: '#ff6b6b' },
            { id: 2, text: 'Item 2', color: '#4ecdc4' },
            { id: 3, text: 'Item 3', color: '#45b7d1' },
            { id: 4, text: 'Item 4', color: '#96ceb4' },
            { id: 5, text: 'Item 5', color: '#ffeaa7' }
        ],
        itemIdCounter: 6,
        showAnimation: false,

        // Sección 7: Filtros y Directivas
        price: 29.99,
        filterText: 'Vue.js es genial',
        currentDate: new Date(),
        focusInput: '',
        directiveColor: '#ff6b6b',

        // Sección 8: Lifecycle
        lifecycleLog: [],
        showLifecycleComponent: false,
        lifecycleCounter: 0
    },

    computed: {
        // Calculated properties para la sección 3
        sum() {
            return (this.calc.num1 || 0) + (this.calc.num2 || 0)
        },
        product() {
            return (this.calc.num1 || 0) * (this.calc.num2 || 0)
        },
        formattedResult() {
            return `La suma es ${this.sum} y el producto es ${this.product}`
        },
        fullName: {
            get() {
                return `${this.firstName} ${this.lastName}`
            },
            set(value) {
                const names = value.split(' ')
                this.firstName = names[0] || ''
                this.lastName = names[1] || ''
            }
        }
    },

    watch: {
        searchQuery(newQuery) {
            this.performSearch(newQuery)
        }
    },

    methods: {
        // Métodos para la sección 2: Directivas
        addTask() {
            if (this.newTask.trim()) {
                this.tasks.push({
                    id: this.taskIdCounter++,
                    text: this.newTask.trim(),
                    completed: false
                })
                this.newTask = ''
            }
        },
        removeTask(index) {
            this.tasks.splice(index, 1)
        },

        // Métodos para la sección 3: Watchers
        performSearch(query) {
            if (!query.trim()) {
                this.searchResults = []
                return
            }

            this.searchCount++
            this.lastSearch = query

            // Simular búsqueda
            setTimeout(() => {
                this.searchResults = this.searchDatabase.filter(item =>
                    item.toLowerCase().includes(query.toLowerCase())
                )
            }, 300)
        },

        // Métodos para la sección 4: Eventos
        handleClick() {
            this.addEventLog('Click normal ejecutado')
        },
        handleClickOnce() {
            this.addEventLog('Click once ejecutado (solo una vez)')
        },
        handlePreventDefault(event) {
            this.addEventLog('Prevent default - evento cancelado')
        },
        handleAreaClick() {
            this.addEventLog('Área clickeada')
        },
        handleStopPropagation() {
            this.addEventLog('Stop propagation - burbujeo detenido')
        },
        handleEnter() {
            this.keyPressed = 'Enter presionado'
            this.addEventLog(`Enter presionado: "${this.keyInput}"`)
        },
        handleEscape() {
            this.keyPressed = 'Escape presionado'
            this.keyInput = ''
            this.addEventLog('Escape presionado - input limpiado')
        },
        handleTab() {
            this.keyPressed = 'Tab presionado'
            this.addEventLog('Tab presionado')
        },
        handleCtrlEnter() {
            this.keyPressed = 'Ctrl+Enter presionado'
            this.addEventLog(`Ctrl+Enter: "${this.comboInput}"`)
        },
        handleShiftEnter() {
            this.keyPressed = 'Shift+Enter presionado'
            this.addEventLog(`Shift+Enter: "${this.comboInput}"`)
        },
        addEventLog(message) {
            this.eventLog.unshift(`${new Date().toLocaleTimeString()}: ${message}`)
            if (this.eventLog.length > 10) {
                this.eventLog.pop()
            }
        },
        clearEventLog() {
            this.eventLog = []
        },
        increment(amount) {
            this.counter += amount
        },
        decrement(amount) {
            this.counter -= amount
        },
        resetCounter() {
            this.counter = 0
        },

        // Métodos para la sección 5: Componentes
        updateUser(user) {
            alert(`Editar usuario: ${user.name}`)
        },
        deleteUser(userId) {
            this.users = this.users.filter(u => u.id !== userId)
        },
        addRandomUser() {
            const names = ['Pedro', 'Laura', 'Miguel', 'Carmen', 'Andrés', 'Sofia']
            const roles = ['Desarrollador', 'Diseñador', 'Tester', 'DevOps', 'Analista']
            
            const name = names[Math.floor(Math.random() * names.length)]
            const role = roles[Math.floor(Math.random() * roles.length)]
            
            this.users.push({
                id: Date.now(),
                name: name + ' ' + (Math.floor(Math.random() * 100)),
                email: `${name.toLowerCase()}@example.com`,
                role: role
            })
        },

        // Métodos para la sección 6: Transiciones
        addItem() {
            const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#ffeaa7', '#dda0dd', '#98d8c8']
            this.animatedItems.push({
                id: this.itemIdCounter++,
                text: `Item ${this.itemIdCounter - 1}`,
                color: colors[Math.floor(Math.random() * colors.length)]
            })
        },
        removeItem() {
            if (this.animatedItems.length > 0) {
                const randomIndex = Math.floor(Math.random() * this.animatedItems.length)
                this.animatedItems.splice(randomIndex, 1)
            }
        },
        shuffleItems() {
            // Algoritmo Fisher-Yates para mezclar
            for (let i = this.animatedItems.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [this.animatedItems[i], this.animatedItems[j]] = [this.animatedItems[j], this.animatedItems[i]]
            }
        },
        triggerAnimation() {
            this.showAnimation = true
            setTimeout(() => {
                this.showAnimation = false
            }, 2000)
        },

        // Métodos para la sección 8: Lifecycle
        createComponent() {
            this.showLifecycleComponent = true
            this.logLifecycleEvent('created', 'Componente solicitado para creación')
        },
        destroyComponent() {
            this.showLifecycleComponent = false
            this.logLifecycleEvent('destroyed', 'Componente solicitado para destrucción')
        },
        logLifecycleEvent(hook, message) {
            this.lifecycleLog.unshift({
                time: new Date().toLocaleTimeString(),
                hook: hook,
                message: message
            })
            if (this.lifecycleLog.length > 20) {
                this.lifecycleLog.pop()
            }
        },
        clearLifecycleLog() {
            this.lifecycleLog = []
        }
    },

    created() {
        this.logLifecycleEvent('created', 'Aplicación principal creada')
    },

    mounted() {
        this.logLifecycleEvent('mounted', 'Aplicación principal montada')
        
        // Actualizar fecha cada segundo para demostrar reactividad
        setInterval(() => {
            this.currentDate = new Date()
        }, 1000)
    }
})