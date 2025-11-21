<template>
	<div id="uploadFile" class="box-wrapper">
		<h2 class="mb-8 flex flex-row items-center text-xl font-semibold">
			<i class="isax isax-bold-arrow-left-2 me-2" @click="$router.go(-1)"></i>
			Upload File
		</h2>
		<div class="flex flex-row justify-between">
			<div class="w-1/2">
				<div class="card p-8">
					<!-- <div class="p-card p-component">
            <div class="field">
              <div class="p-float-label">
                <input type="text" v-model="upload.cdnBaseUrl" class="p-inputtext p-component w-100"
                  :class="upload.cdnBaseUrl ? 'p-filled' : ''" id="cdnBaseUrl">
                <label for="cdnBaseUrl">CDN Base Url</label>
              </div>
            </div>
            <div class="field">
              <div class="p-float-label">
                <input type="text" v-model="upload.uploadFileUrl" class="p-inputtext p-component w-100"
                  :class="upload.uploadFileUrl ? 'p-filled' : ''" id="uploadFileUrl">
                <label for="uploadFileUrl">File Upload Url</label>
              </div>
            </div>
            <div class="field">
              <div class="p-float-label">
                <input type="text" v-model="upload.destinationFileUrl" class="p-inputtext p-component w-100"
                  :class="upload.destinationFileUrl ? 'p-filled' : ''" id="destinationFileUrl">
                <label for="destinationFileUrl">Destination File Url</label>
              </div>
            </div>
            <div class="btn-wrapper">
              <button class="btn btn-submit" @click.prevent="uploadFile">
                <i class="isax isax-bold-document-upload"></i>
                Upload File
              </button>
            </div>
            <div class="field mt-4">
              <h3>Result</h3>
              <json-viewer :value="uploadResult" boxed :expanded="true"></json-viewer>
            </div>
          </div> -->
					<FormKit
						type="form"
						id="registration-example"
						:form-class="submitted ? 'hide' : 'show'"
						submit-label="Upload"
						@submit="uploadFile"
						:actions="false"
						#default="{ value }"
					>
						<FormKit
							type="text"
							name="sessionName"
							label="CDN Base Url"
							v-model="upload.cdnBaseUrl"
							placeholder="CDN Base Url"
							help="Enter CDN Base Url"
							validation="required"
							:wrapper-class="{ $reset: true, 'w-full': true }"
							outer-class="$reset mx-auto"
						/>
						<FormKit
							type="text"
							name="sessionName"
							label="File Upload Url"
							v-model="upload.uploadFileUrl"
							placeholder="File Upload Url"
							help="Enter File Upload Url"
							validation="required"
							:wrapper-class="{ $reset: true, 'w-full': true, ' mt-4': true }"
							outer-class="$reset mx-auto"
						/>
						<FormKit
							type="text"
							name="sessionName"
							label="Destination File Url"
							v-model="upload.destinationFileUrl"
							placeholder="Destination File Url"
							help="Enter Destination File Url"
							validation="required"
							:wrapper-class="{ $reset: true, 'w-full': true, ' mt-4': true }"
							outer-class="$reset mx-auto"
						/>
						<FormKit
							type="submit"
							label="Upload File"
							outer-class="$reset"
							:wrapper-class="{ $reset: true }"
							:classes="{
								input: {
									$reset: true,
									'btn btn-neutral': true,
									'px-8': true,
									'py-2': true,
									'rounded-lg': true,
									'text-white': true,
									'font-semibold': true,
									'mt-4': true,
								},
							}"
						/>
					</FormKit>
					<h3 class="text-med mt-8 font-semibold">Result</h3>
					<json-viewer :value="uploadResult" boxed :expanded="true"></json-viewer>
				</div>
			</div>
			<div class="border border-slate-300 ms-8 w-1/2 p-8 rounded-lg">
				<div class="box-login">
					<h4 class="text-med font-semibold">Please start the multipart server before uploading files testing</h4>
					<ul class="list-none">
						<li class="text-med font-normal">
							cdnBaseUrl:
							<div>"https://cstest.mkcl.org/uploadFile/uploadsinglefile"</div>
						</li>
						<div class="divider divide-slate-100"></div>
						<li class="text-med font-normal">
							uploadFileUrl:
							<div class="w-90 break-all	">
								"/app/CoreSLS/ProjectConfigBackup/1JFfwe3g8vHuNOtxk2BsH09pBA5/05_06_2021/1JFfwe3g8vHuNOtxk2BsH09pBA5_1622894824.json"
							</div>
						</li>
						<div class="divider divide-slate-100"></div>
						<li class="text-med font-normal">destinationFileUrl: ""</li>
					</ul>
				</div>
			</div>
		</div>
	</div>
</template>

<script>
	import MQL from "@/plugins/mql.js"
	import jsonViewer from "vue-json-viewer"
	export default {
		data() {
			return {
				upload: {},
				uploadId: "",
				uploadResult: "",
			}
		},
		components: {
			jsonViewer,
		},
		methods: {
			uploadFile() {
				// var a = []
				// a.push(this.upload.uploadFileUrl)
				// this.upload.uploadFileUrl = a
				var a = {
					cdnBaseUrl: [this.upload.cdnBaseUrl],
					uploadFileUrl: [this.upload.uploadFileUrl],
					destinationFileUrl: [this.upload.destinationFileUrl],
				}
				new MQL()
					.setActivity("o.[UploadFileUsingUM]")
					.setData(a)
					.fetch()
					.then((rs) => {
						let res = rs.getActivity("UploadFileUsingUM", true)
						if (rs.isValid("UploadFileUsingUM")) {
							this.upload = {}
							this.uploadResult = res.result
							this.$toast.success("Upload Success")
						} else {
							rs.showErrorToast("UploadFileUsingUM")
						}
					})
			},
		},
	}
</script>
