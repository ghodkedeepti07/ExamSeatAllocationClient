<template>
    <div class="p-8">
        <!-- Page Title -->
        <h1 class="page-title">FormKit Components</h1>

        <!-- Page Breadcrumb Start -->
        <div class="breadcrumbs text-sm">
            <ul class="list-none">
                <li>
                    <router-link to="/" class="text-slate-400"> Home </router-link>
                </li>
                <li>
                    <router-link to="" class="text-slate-700">
                        FormKit Components
                    </router-link>
                </li>
            </ul>
        </div>
        <!-- Page Breadcrumb END -->

        <div class="divider"></div>
        <div class="box max-w-5xl mx-auto">
            <div class="note note-main mb-6">
                <i class="fa-light fa-circle-info" />
                Note:
                <span class="font-semibold">This is a Reference file for FormKit Components do not edit.</span>
            </div>
            <div class="form-grid mb-6">

                <!-- FormKit Radio Component Start -->
                <FormKit 
                v-model="sortOrder" 
                type="radio" 
                label="FormKit Radio" 
                :options="[
                    { label: 'Option 1', value: 'Option 1', },
                    { label: 'Option 2', value: 'Option 2' },
                    { label: 'Option 3', value: 'Option 3' },
                ]" 
                help="Select Any One Option"
                />
                <!-- FormKit Radio Component END -->


                <!-- FormKit Checkbox Component Start -->
                <FormKit 
                v-model="value" 
                type="checkbox" 
                label="FormKit Checkbox"
                :options="['Option 1', 'Option 2', 'Option 3', 'Option 4']" 
                help="Select your options"
                validation="required|min:3" 
                />
                <!-- FormKit Checkbox Component END -->


                <!-- FormKit Text Input Component Start -->
                <FormKit 
                type="text" 
                label="FormKit Text Input" 
                value="Satyam" 
                help="Enter a username which is assign to you!"
                validation="required"
                :validation-messages="{
                required: 'Please Enter Proper Username',
                }"
                />
                <!-- FormKit Text Input Component End -->


                <!-- FormKit Email Input Component Start -->
                <FormKit 
                type="email" 
                label="FormKit Email Input" 
                help="Please enter your email address"
                validation="required|email|ends_with:mkcl.org"
                placeholder="satyamv@mkcl.org"
                />
                <!-- FormKit Email Input Component End -->


                <!-- FormKit Number Input Component Start -->
                <FormKit 
                type="number" 
                label="FormKit Number Input" 
                help="Please enter number of your choice"
                name="anynumber"
                value="14"
                step="4"
                />
                <!-- FormKit Number Input Component End -->

                <!-- FormKit Password Input Component Start -->
                <FormKit 
                type="password" 
                name="password"
                label="FormKit Password Input" 
                help="Please enter password of your choice"
                validation="required"
                />
                <!-- FormKit Password Input Component End -->

                <!-- FormKit Password Input with Icon Component Start -->
                <FormKit 
                type="password" 
                name="password"
                label="FormKit Password Input with icon" 
                help="Please enter password of your choice"
                validation="required"
                suffix-icon="eyeClosed"
                @suffix-icon-click="handleIconClick"
                />
                <!-- FormKit Password Input with Icon Component End -->

                <!-- FormKit Telephone Component Start -->
                <FormKit 
                type="tel" 
                label="FormKit Telephone Input" 
                help="Please enter telephone Number"
                placeholder="xxx-xxx-xxxx"
                validation="matches:/^[0-9]{3}-[0-9]{3}-[0-9]{4}$/"
                :validation-messages="{
                    matches: 'Phone number must be in the format xxx-xxx-xxxx',
                }"
                />
                <!-- FormKit Telephone Component End -->


                <!-- FormKit Select Component Start -->
                <FormKit
                type="select"
                label="FormKit Select"
                name="country"
                placeholder="Select a country"
                :options="[
                    { label: 'India', value: 'in' },
                    { label: 'Italy', value: 'it' },
                ]"
                help="You know the answer"
                validation="required|is:in"
                :validation-messages="{
                    is: 'Nope! India is the best',
                }"
                />
                <!-- FormKit Select Component END -->

                <!-- FormKit File Component Start -->
                <FormKit
                type="file"
                label="Formkit File Component"
                accept=".pdf,.doc,.docx,.xml,.md,.csv"
                help="Select as many documents as you would like."
                multiple="true"
                />
                <!-- FormKit File Component END -->

                <!-- FormKit TextArea Component Start -->

                    <div class="col-span-full">
                        <FormKit
                        type="textarea"
                        name="instructions"
                        label="FormKit Textarea"
                        placeholder="Enter long text here..."
                        help="Enter Message"
                        />
                    </div>

                <!-- FormKit TextArea Component END -->

            </div>

            


        </div>
    </div>
</template>

<script>
export default {
    name: '',
    data () {
        return {
            sortOrder: 'examFormNo'
        }
    },
    methods: {
        handleIconClick (node, e) {
            node.props.suffixIcon = node.props.suffixIcon === 'eye' ? 'eyeClosed' : 'eye'
             node.props.type = node.props.type === 'password' ? 'text' : 'password'
        }
    }
}
</script>

<style></style>